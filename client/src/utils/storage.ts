import {
  AnalysisHistoryItem,
  AnalysisResult,
  CommunicationFormState,
  SavedReport,
  TestCaseValidationRecord,
} from '../types';
import { FIVE_TEST_CASES } from '../data/testCasesData';

const REPORTS_STORAGE_KEY = 'communiselect_saved_reports_v1';
const HISTORY_STORAGE_KEY = 'communiselect_analysis_history_v1';
const TEST_VALIDATIONS_KEY = 'communiselect_test_validations_v1';

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSavedReports(): SavedReport[] {
  const parsed = safeParseJson<SavedReport[]>(
    localStorage.getItem(REPORTS_STORAGE_KEY),
    []
  );
  return Array.isArray(parsed) ? parsed : [];
}

export function persistSavedReports(reports: SavedReport[]): void {
  localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
}

export function loadAnalysisHistory(): AnalysisHistoryItem[] {
  const parsed = safeParseJson<AnalysisHistoryItem[]>(
    localStorage.getItem(HISTORY_STORAGE_KEY),
    []
  );
  return Array.isArray(parsed) ? parsed : [];
}

export function persistAnalysisHistory(history: AnalysisHistoryItem[]): void {
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
}

export function loadTestValidations(): Record<string, TestCaseValidationRecord> {
  const saved = safeParseJson<Record<string, TestCaseValidationRecord>>(
    localStorage.getItem(TEST_VALIDATIONS_KEY),
    {}
  );

  const merged: Record<string, TestCaseValidationRecord> = {};
  for (const tc of FIVE_TEST_CASES) {
    const existing = saved[tc.id];
    merged[tc.id] = {
      testCaseId: tc.id,
      recommendedTool: existing?.recommendedTool || '',
      recommendationReason: existing?.recommendationReason || '',
      actualAiOutput: existing?.actualAiOutput || '',
      validationStatus: existing?.validationStatus || 'Pending',
      reviewerNotes: existing?.reviewerNotes || '',
      lastRunAt: existing?.lastRunAt,
    };
  }
  return merged;
}

export function persistTestValidations(
  records: Record<string, TestCaseValidationRecord>
): void {
  localStorage.setItem(TEST_VALIDATIONS_KEY, JSON.stringify(records));
}

export function resolveFormFieldValues(formState: CommunicationFormState): {
  communicationType: string;
  audience: string;
  purpose: string;
  confidentialityLevel: 'Public' | 'Internal' | 'Confidential' | 'Highly Confidential';
  outputFormat: string;
  additionalInstructions: string;
} {
  let communicationType = formState.communicationType;
  if (formState.communicationType === 'Other') {
    if (formState.otherCommunicationType === 'Other (Custom)') {
      communicationType = formState.customCommunicationType.trim();
    } else {
      communicationType = formState.otherCommunicationType.trim();
    }
  }

  const audience =
    formState.audience === 'Other'
      ? formState.customAudience.trim()
      : formState.audience.trim();

  const purpose =
    formState.purpose === 'Other'
      ? formState.customPurpose.trim()
      : formState.purpose.trim();

  const outputFormat =
    formState.outputFormat === 'Other'
      ? formState.customOutputFormat.trim()
      : formState.outputFormat.trim();

  return {
    communicationType,
    audience,
    purpose,
    confidentialityLevel: (formState.confidentialityLevel || 'Internal') as
      | 'Public'
      | 'Internal'
      | 'Confidential'
      | 'Highly Confidential',
    outputFormat,
    additionalInstructions: formState.additionalInstructions.trim(),
  };
}

export function formatRecommendationText(result: AnalysisResult): string {
  const topTool = result.recommendedTools[0];
  const lines: string[] = [
    'CommuniSelect — Communication Tool Recommendation Report',
    '==========================================================',
    `Task Category: ${result.taskCategory}`,
    `Communication Type: ${result.communicationType}`,
    `Audience: ${result.audience}`,
    `Purpose: ${result.purpose}`,
    `Confidentiality Level: ${result.confidentialityLevel}`,
    `Output Format: ${result.outputFormat}`,
    '',
    'Request Summary:',
    result.requestSummary,
    '',
  ];

  if (topTool) {
    lines.push(
      `Top Recommendation: ${topTool.toolName} (Estimated Suitability: ${topTool.suitabilityScore}/100)`,
      `Reason: ${topTool.reason}`,
      `Best Use: ${topTool.bestUse}`,
      ''
    );
  }

  lines.push('Ranked Recommendations:');
  result.recommendedTools.forEach((tool) => {
    lines.push(
      `${tool.rank}. ${tool.toolName} — Estimated Task Suitability: ${tool.suitabilityScore}/100`,
      `   Reason: ${tool.reason}`,
      `   Strengths: ${tool.strengths.join('; ')}`,
      `   Limitations: ${tool.limitations.join('; ')}`,
      `   Privacy: ${tool.privacyConsiderations}`
    );
  });

  if (result.alternativeTools.length > 0) {
    lines.push('', 'Alternative Tools:');
    result.alternativeTools.forEach((alt) => lines.push(`- ${alt}`));
  }

  if (result.recommendedWorkflow.length > 0) {
    lines.push('', 'Recommended Workflow:');
    result.recommendedWorkflow.forEach((step, idx) => lines.push(`${idx + 1}. ${step}`));
  }

  if (result.suggestedPrompt) {
    lines.push('', 'Suggested Prompt:', result.suggestedPrompt);
  }

  if (result.verificationChecklist.length > 0) {
    lines.push('', 'Verification Checklist:');
    result.verificationChecklist.forEach((item) => lines.push(`[ ] ${item}`));
  }

  lines.push(
    '',
    'Privacy & Confidentiality Warning:',
    result.privacyWarning,
    '',
    'Final Recommendation:',
    result.finalRecommendation
  );

  return lines.join('\n');
}

export function downloadReportAsMarkdown(
  result: AnalysisResult,
  meta?: { createdAt?: string; model?: string }
): void {
  const mdLines = [
    `# CommuniSelect Analysis Report`,
    '',
    meta?.createdAt ? `- **Generated At:** ${new Date(meta.createdAt).toLocaleString()}` : '',
    meta?.model ? `- **Model:** ${meta.model}` : '',
    `- **Task Category:** ${result.taskCategory}`,
    `- **Communication Type:** ${result.communicationType}`,
    `- **Intended Audience:** ${result.audience}`,
    `- **Purpose:** ${result.purpose}`,
    `- **Confidentiality Level:** ${result.confidentialityLevel}`,
    `- **Required Output Format:** ${result.outputFormat}`,
    '',
    `> **Note:** Suitability scores reflect estimated task suitability, not official product ratings.`,
    '',
    `## Request Summary`,
    result.requestSummary,
    '',
    `## Ranked Tool Recommendations`,
    ...result.recommendedTools.flatMap((tool) => [
      `### #${tool.rank} ${tool.toolName} (Estimated Suitability: ${tool.suitabilityScore}/100)`,
      `**Why Selected:** ${tool.reason}`,
      '',
      `**Best Use Case:** ${tool.bestUse}`,
      '',
      `**Strengths:**`,
      ...tool.strengths.map((s) => `- ${s}`),
      '',
      `**Limitations:**`,
      ...tool.limitations.map((l) => `- ${l}`),
      '',
      `**Privacy Considerations:** ${tool.privacyConsiderations}`,
      '',
    ]),
    `## Alternative Tools`,
    ...result.alternativeTools.map((a) => `- ${a}`),
    '',
    `## Recommended Workflow`,
    ...result.recommendedWorkflow.map((w, i) => `${i + 1}. ${w}`),
    '',
    `## Suggested Prompt`,
    '```text',
    result.suggestedPrompt,
    '```',
    '',
    `## Verification Checklist`,
    ...result.verificationChecklist.map((c) => `- [ ] ${c}`),
    '',
    `## Privacy & Reliability Warning`,
    result.privacyWarning,
    '',
    `## Final Recommendation`,
    result.finalRecommendation,
  ].filter((line) => line !== undefined);

  const blob = new Blob([mdLines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = result.communicationType
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  link.href = url;
  link.download = `communiselect-report-${slug || 'analysis'}.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
