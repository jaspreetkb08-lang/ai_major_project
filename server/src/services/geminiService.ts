import { GoogleGenAI } from '@google/genai';
import { env } from '../config/env.js';
import { AI_TOOLS_DATASET } from '../data/aiTools.js';
import { AnalysisRequestPayload } from '../middleware/validateRequest.js';

export interface RecommendedTool {
  rank: number;
  toolName: string;
  suitabilityScore: number;
  reason: string;
  strengths: string[];
  limitations: string[];
  privacyConsiderations: string;
  bestUse: string;
}

export interface AnalysisResultSchema {
  requestSummary: string;
  communicationType: string;
  audience: string;
  purpose: string;
  confidentialityLevel: string;
  outputFormat: string;
  taskCategory: string;
  recommendedTools: RecommendedTool[];
  alternativeTools: string[];
  recommendedWorkflow: string[];
  suggestedPrompt: string;
  verificationChecklist: string[];
  privacyWarning: string;
  finalRecommendation: string;
}

export interface PromptStudioResultSchema {
  scenarioTitle: string;
  basicPrompt: {
    prompt: string;
    sampleOutput: string;
    characteristics: string[];
  };
  contextualPrompt: {
    prompt: string;
    sampleOutput: string;
    elementsIncluded: {
      communicationType: string;
      audience: string;
      purpose: string;
      tone: string;
      outputRequirements: string;
    };
  };
  advancedPrompt: {
    prompt: string;
    sampleOutput: string;
    sixElements: {
      role: string;
      context: string;
      task: string;
      constraints: string;
      examples: string;
      outputFormat: string;
    };
  };
  whyAdvancedIsMoreEffective: string[];
}

export class ServiceError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(code: string, message: string, statusCode = 500) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
  }
}

const COMMUNISELECT_SYSTEM_PROMPT = `You are CommuniSelect, an expert AI communication consultant and AI tool selection specialist.

Analyse the user's communication requirements and recommend the most suitable AI tools.

You must carefully consider:
- Communication type
- Audience
- Purpose
- Confidentiality level
- Required output format
- Additional instructions

Understand the complete task before recommending a tool.
Compare tools based on their actual suitability.
Do not recommend tools merely because they are popular.
Explain the reason for each recommendation.
Mention limitations and privacy concerns.

For highly confidential information, warn users not to submit sensitive data to an external AI platform without checking organisational policies, platform terms and applicable privacy requirements.

If the input is unclear, explain what information is missing.
Never invent facts, pricing, certifications, or unverified security guarantees.
Scores (suitabilityScore from 0 to 100) represent estimated task suitability based on the provided capability matrix and user requirements, NOT official product ratings.

Evaluate ONLY from the following supported AI tools:
ChatGPT, Google Gemini, Claude, Microsoft Copilot, Grammarly, Canva AI, Notion AI, Perplexity.

Return ONLY valid JSON matching the exact required schema without markdown fences or extra commentary.`;

function stripMarkdownFences(raw: string): string {
  const trimmed = raw.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenceMatch ? fenceMatch[1].trim() : trimmed;
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value.trim() : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === 'string' ? item.trim() : String(item ?? '').trim()))
    .filter(Boolean);
}

function validateAndNormalizeAnalysis(
  parsed: unknown,
  input: AnalysisRequestPayload
): AnalysisResultSchema {
  if (!parsed || typeof parsed !== 'object') {
    throw new ServiceError(
      'INVALID_AI_RESPONSE',
      'Gemini returned a non-object JSON payload.',
      502
    );
  }

  const obj = parsed as Record<string, unknown>;

  if (!Array.isArray(obj.recommendedTools) || obj.recommendedTools.length === 0) {
    throw new ServiceError(
      'INVALID_AI_RESPONSE',
      'Gemini response did not include any recommendedTools.',
      502
    );
  }

  const recommendedTools: RecommendedTool[] = obj.recommendedTools.map((tool, index) => {
    const t = (tool && typeof tool === 'object' ? tool : {}) as Record<string, unknown>;
    const rawScore = Number(t.suitabilityScore);
    const boundedScore = Number.isFinite(rawScore)
      ? Math.max(0, Math.min(100, Math.round(rawScore)))
      : 75;

    return {
      rank: Number.isFinite(Number(t.rank)) ? Number(t.rank) : index + 1,
      toolName: asString(t.toolName, `Tool ${index + 1}`),
      suitabilityScore: boundedScore,
      reason: asString(t.reason, 'Selected based on task suitability.'),
      strengths: asStringArray(t.strengths),
      limitations: asStringArray(t.limitations),
      privacyConsiderations: asString(
        t.privacyConsiderations,
        'Review platform privacy terms and organizational policies before submitting data.'
      ),
      bestUse: asString(t.bestUse, 'General communication support for this task.'),
    };
  });

  recommendedTools.sort((a, b) => a.rank - b.rank);

  const highConfidentialityFallbackWarning =
    input.confidentialityLevel === 'Highly Confidential'
      ? 'HIGHLY CONFIDENTIAL WARNING: Do not submit sensitive, regulated, proprietary, or personally identifiable data to any external AI platform without first checking your organizational policies, platform terms, and applicable privacy requirements.'
      : input.confidentialityLevel === 'Confidential'
      ? 'CONFIDENTIALITY NOTICE: Avoid pasting sensitive identifiers, client names, or restricted figures directly into consumer AI tools. Anonymize details or use approved enterprise accounts.'
      : 'Verify output accuracy and ensure no unintended sensitive details are included before sharing.';

  return {
    requestSummary: asString(
      obj.requestSummary,
      `${input.communicationType} for ${input.audience} aimed at "${input.purpose}" in ${input.outputFormat} format (${input.confidentialityLevel}).`
    ),
    communicationType: asString(obj.communicationType, input.communicationType),
    audience: asString(obj.audience, input.audience),
    purpose: asString(obj.purpose, input.purpose),
    confidentialityLevel: asString(obj.confidentialityLevel, input.confidentialityLevel),
    outputFormat: asString(obj.outputFormat, input.outputFormat),
    taskCategory: asString(obj.taskCategory, 'Business & Professional Communication'),
    recommendedTools,
    alternativeTools: asStringArray(obj.alternativeTools),
    recommendedWorkflow: asStringArray(obj.recommendedWorkflow),
    suggestedPrompt: asString(obj.suggestedPrompt),
    verificationChecklist: asStringArray(obj.verificationChecklist),
    privacyWarning: asString(obj.privacyWarning, highConfidentialityFallbackWarning),
    finalRecommendation: asString(obj.finalRecommendation),
  };
}

function getClient(): GoogleGenAI {
  if (!env.isGeminiConfigured) {
    throw new ServiceError(
      'API_KEY_MISSING',
      'Gemini API key is not configured on the server. Add GEMINI_API_KEY to .env (see .env.example) and restart the backend server.',
      503
    );
  }
  return new GoogleGenAI({ apiKey: env.geminiApiKey });
}

const FALLBACK_GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-flash-latest',
  'gemini-3-flash-preview',
];

function isFallbackEligibleError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err ?? '')).toLowerCase();
  return (
    msg.includes('not_found') ||
    msg.includes('404') ||
    msg.includes('no longer available') ||
    msg.includes('unavailable') ||
    msg.includes('503') ||
    msg.includes('high demand') ||
    msg.includes('overloaded') ||
    msg.includes('resource_exhausted') ||
    msg.includes('429')
  );
}

async function generateJsonContentWithFallback(
  ai: GoogleGenAI,
  contents: string,
  systemInstruction: string,
  temperature: number
): Promise<{ text: string; usedModel: string }> {
  const candidates = Array.from(
    new Set([env.geminiModel, ...FALLBACK_GEMINI_MODELS].filter(Boolean))
  );

  let lastError: unknown;

  for (let i = 0; i < candidates.length; i++) {
    const model = candidates[i];
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          temperature,
        },
      });
      const rawText = response.text;
      if (!rawText) {
        throw new ServiceError(
          'EMPTY_AI_RESPONSE',
          'Gemini returned an empty response. Please retry your analysis.',
          502
        );
      }
      return { text: rawText, usedModel: model };
    } catch (err) {
      lastError = err;
      const hasNextCandidate = i < candidates.length - 1;
      if (hasNextCandidate && isFallbackEligibleError(err)) {
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

export async function analyzeCommunicationWithGemini(
  input: AnalysisRequestPayload
): Promise<{ analysis: AnalysisResultSchema; usedModel: string }> {
  const ai = getClient();

  const userPrompt = `
Analyse this communication task and return a structured JSON recommendation strictly adhering to the schema.

### USER COMMUNICATION REQUIREMENTS
- Communication Type: ${input.communicationType}
- Intended Audience: ${input.audience}
- Purpose of Communication: ${input.purpose}
- Confidentiality Level: ${input.confidentialityLevel}
- Required Output Format: ${input.outputFormat}
- Additional Instructions: ${input.additionalInstructions || 'None provided'}

### SUPPORTED AI TOOLS CAPABILITY DATASET
${JSON.stringify(AI_TOOLS_DATASET, null, 2)}

### REQUIRED JSON RESPONSE SCHEMA
{
  "requestSummary": "Concise summary of the complete communication task",
  "communicationType": "${input.communicationType}",
  "audience": "${input.audience}",
  "purpose": "${input.purpose}",
  "confidentialityLevel": "${input.confidentialityLevel}",
  "outputFormat": "${input.outputFormat}",
  "taskCategory": "Short classification label (e.g., Executive Persuasion, Academic Request, Customer De-escalation)",
  "recommendedTools": [
    {
      "rank": 1,
      "toolName": "Exact tool name from supported list",
      "suitabilityScore": 92,
      "reason": "Specific justification linked to type, audience, purpose, confidentiality, and format",
      "strengths": ["Strength 1", "Strength 2"],
      "limitations": ["Limitation 1", "Limitation 2"],
      "privacyConsiderations": "Privacy guidance aligned with the confidentiality level",
      "bestUse": "How to specifically apply this tool for the task"
    }
  ],
  "alternativeTools": ["Tool Name — brief explanation of when to use it instead"],
  "recommendedWorkflow": ["Step 1...", "Step 2...", "Step 3..."],
  "suggestedPrompt": "A complete, ready-to-copy contextual/advanced prompt tailored to the task",
  "verificationChecklist": ["Check 1...", "Check 2..."],
  "privacyWarning": "Clear confidentiality and privacy guidance based on ${input.confidentialityLevel}",
  "finalRecommendation": "Clear actionable summary recommending the top tool(s) and next step"
}

Include 3 to 4 ranked tools in recommendedTools (rank 1 = best fit) and 2 to 3 entries in alternativeTools.
Ensure every field in the JSON schema is populated accurately.`;

  try {
    const { text: rawText, usedModel } = await generateJsonContentWithFallback(
      ai,
      userPrompt,
      COMMUNISELECT_SYSTEM_PROMPT,
      0.25
    );

    let parsed: unknown;
    try {
      parsed = JSON.parse(stripMarkdownFences(rawText));
    } catch {
      throw new ServiceError(
        'INVALID_AI_RESPONSE',
        'Gemini returned malformed JSON that could not be safely parsed. Please retry.',
        502
      );
    }

    return {
      analysis: validateAndNormalizeAnalysis(parsed, input),
      usedModel,
    };
  } catch (err) {
    if (err instanceof ServiceError) {
      throw err;
    }
    const message = err instanceof Error ? err.message : 'Unknown Gemini API failure.';
    throw new ServiceError(
      'GEMINI_API_ERROR',
      `Failed to complete Gemini analysis: ${message}`,
      502
    );
  }
}

export interface PromptStudioPayload {
  scenarioTitle: string;
  communicationType: string;
  audience: string;
  purpose: string;
  tone: string;
  outputRequirements: string;
}

export async function generatePromptStudioWithGemini(
  input: PromptStudioPayload
): Promise<{ data: PromptStudioResultSchema; usedModel: string }> {
  const ai = getClient();

  const prompt = `Create three progressive prompt versions (Basic, Contextual, and Advanced) and realistic sample AI outputs for the following communication task.

Scenario Title: ${input.scenarioTitle || `${input.communicationType} for ${input.audience}`}
Communication Type: ${input.communicationType}
Audience: ${input.audience}
Purpose: ${input.purpose}
Tone: ${input.tone}
Output Requirements: ${input.outputRequirements}

Requirements:
1. basicPrompt: Simple instruction without much context, plus a realistic sample output showing how generic/vague the AI response becomes, and 2-3 bullet characteristics.
2. contextualPrompt: Includes communication type, audience, purpose, tone, and output requirements, plus a stronger sample output.
3. advancedPrompt: Explicitly incorporates all 6 prompt engineering elements (1. Role, 2. Context, 3. Task, 4. Constraints, 5. Examples, 6. Output Format), plus a significantly higher-quality sample output.
4. whyAdvancedIsMoreEffective: 4 concise points explaining why the Advanced prompt outperforms Basic and Contextual prompts for this specific task.

Return ONLY valid JSON matching this schema:
{
  "scenarioTitle": "",
  "basicPrompt": {
    "prompt": "",
    "sampleOutput": "",
    "characteristics": [""]
  },
  "contextualPrompt": {
    "prompt": "",
    "sampleOutput": "",
    "elementsIncluded": {
      "communicationType": "",
      "audience": "",
      "purpose": "",
      "tone": "",
      "outputRequirements": ""
    }
  },
  "advancedPrompt": {
    "prompt": "",
    "sampleOutput": "",
    "sixElements": {
      "role": "",
      "context": "",
      "task": "",
      "constraints": "",
      "examples": "",
      "outputFormat": ""
    }
  },
  "whyAdvancedIsMoreEffective": [""]
}`;

  try {
    const { text: rawText, usedModel } = await generateJsonContentWithFallback(
      ai,
      prompt,
      'You are an expert prompt engineering instructor specializing in business and academic communication. Return only valid JSON without markdown wrappers.',
      0.35
    );

    let parsed: unknown;
    try {
      parsed = JSON.parse(stripMarkdownFences(rawText));
    } catch {
      throw new ServiceError(
        'INVALID_AI_RESPONSE',
        'Gemini returned malformed JSON for Prompt Studio.',
        502
      );
    }

    const obj = parsed as Record<string, unknown>;
    if (!obj.basicPrompt || !obj.contextualPrompt || !obj.advancedPrompt) {
      throw new ServiceError(
        'INVALID_AI_RESPONSE',
        'Prompt Studio response was missing one or more required prompt tiers.',
        502
      );
    }

    return {
      data: obj as unknown as PromptStudioResultSchema,
      usedModel,
    };
  } catch (err) {
    if (err instanceof ServiceError) {
      throw err;
    }
    const message = err instanceof Error ? err.message : 'Unknown Gemini API error.';
    throw new ServiceError(
      'GEMINI_API_ERROR',
      `Failed to generate Prompt Studio examples: ${message}`,
      502
    );
  }
}
