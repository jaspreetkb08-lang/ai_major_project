import {
  AnalysisRequestPayload,
  AnalysisResult,
  ApiHealthStatus,
  PromptStudioResult,
} from '../types';

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'
).replace(/\/$/, '');

export class ApiClientError extends Error {
  public readonly code: string;
  public readonly status: number;

  constructor(code: string, message: string, status: number) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function parseJsonSafe(response: Response): Promise<Record<string, unknown>> {
  try {
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export async function fetchApiHealth(): Promise<ApiHealthStatus> {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new ApiClientError(
      String(data.error || 'HEALTH_CHECK_FAILED'),
      String(data.message || 'Unable to reach CommuniSelect backend.'),
      response.status
    );
  }
  return data as unknown as ApiHealthStatus;
}

export async function analyzeCommunicationRequest(
  payload: AnalysisRequestPayload
): Promise<{ analysis: AnalysisResult; model: string; generatedAt: string }> {
  const response = await fetch(`${API_BASE_URL}/api/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new ApiClientError(
      String(data.error || 'API_ERROR'),
      String(
        data.message ||
          'Unable to complete communication analysis. Please check backend connectivity and try again.'
      ),
      response.status
    );
  }

  return {
    analysis: data.analysis as AnalysisResult,
    model: String(data.model || 'Gemini'),
    generatedAt: String(data.generatedAt || new Date().toISOString()),
  };
}

export async function generatePromptStudioExamples(payload: {
  scenarioTitle: string;
  communicationType: string;
  audience: string;
  purpose: string;
  tone: string;
  outputRequirements: string;
}): Promise<{ data: PromptStudioResult; model: string; generatedAt: string }> {
  const response = await fetch(`${API_BASE_URL}/api/prompt-studio`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new ApiClientError(
      String(data.error || 'API_ERROR'),
      String(
        data.message ||
          'Unable to generate Prompt Studio examples from Gemini. Please check configuration.'
      ),
      response.status
    );
  }

  return {
    data: data.data as PromptStudioResult,
    model: String(data.model || 'Gemini'),
    generatedAt: String(data.generatedAt || new Date().toISOString()),
  };
}
