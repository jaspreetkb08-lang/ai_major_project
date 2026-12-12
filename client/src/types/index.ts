export type ConfidentialityLevel =
  | 'Public'
  | 'Internal'
  | 'Confidential'
  | 'Highly Confidential';

export type CapabilityRating = 'Strong' | 'Moderate' | 'Limited' | 'Needs Verification';

export interface CommunicationFormState {
  communicationType: string;
  otherCommunicationType: string;
  customCommunicationType: string;
  audience: string;
  customAudience: string;
  purpose: string;
  customPurpose: string;
  confidentialityLevel: ConfidentialityLevel | '';
  outputFormat: string;
  customOutputFormat: string;
  additionalInstructions: string;
}

export interface AnalysisRequestPayload {
  communicationType: string;
  audience: string;
  purpose: string;
  confidentialityLevel: ConfidentialityLevel;
  outputFormat: string;
  additionalInstructions: string;
}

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

export interface AnalysisResult {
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

export interface SavedReport {
  id: string;
  createdAt: string;
  formState: CommunicationFormState;
  resolvedPayload: AnalysisRequestPayload;
  result: AnalysisResult;
  model: string;
}

export interface AnalysisHistoryItem {
  id: string;
  createdAt: string;
  communicationType: string;
  audience: string;
  purpose: string;
  confidentialityLevel: string;
  topTool: string;
  topScore: number;
  savedReportId?: string;
}

export interface AIToolProfile {
  name: string;
  tagline: string;
  category: string;
  capabilities: {
    writing: CapabilityRating;
    research: CapabilityRating;
    presentations: CapabilityRating;
    summarisation: CapabilityRating;
    editingAndGrammar: CapabilityRating;
    productivity: CapabilityRating;
  };
  mainCapabilities: string[];
  bestUseCases: string[];
  strengths: string[];
  limitations: string[];
  suitableCommunicationTasks: string[];
  outputCapabilities: string[];
  privacyConsiderations: string;
  officialWebsite: string;
}

export interface PromptStudioScenario {
  id: string;
  title: string;
  communicationType: string;
  audience: string;
  purpose: string;
  tone: string;
  outputRequirements: string;
  defaultData: PromptStudioResult;
}

export interface PromptStudioResult {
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

export type ValidationStatus = 'Pending' | 'Pass' | 'Needs Review' | 'Fail';

export interface TestCaseScenario {
  id: string;
  number: number;
  title: string;
  summary: string;
  formState: CommunicationFormState;
  expectedRecommendedTools: string[];
  expectedOutput: string;
}

export interface TestCaseValidationRecord {
  testCaseId: string;
  recommendedTool: string;
  recommendationReason: string;
  actualAiOutput: string;
  validationStatus: ValidationStatus;
  reviewerNotes: string;
  lastRunAt?: string;
}

export interface ApiHealthStatus {
  status: string;
  service: string;
  geminiConfigured: boolean;
  model: string;
}
