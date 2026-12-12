import { Request, Response } from 'express';
import { env } from '../config/env.js';
import { AI_TOOLS_DATASET } from '../data/aiTools.js';
import {
  analyzeCommunicationWithGemini,
  generatePromptStudioWithGemini,
  ServiceError,
} from '../services/geminiService.js';
import { AnalysisRequestPayload } from '../middleware/validateRequest.js';

export function getHealth(_req: Request, res: Response): void {
  res.json({
    status: 'ok',
    service: 'CommuniSelect API',
    geminiConfigured: env.isGeminiConfigured,
    model: env.geminiModel,
  });
}

export function getTools(_req: Request, res: Response): void {
  res.json({
    tools: AI_TOOLS_DATASET,
  });
}

export async function postAnalyze(req: Request, res: Response): Promise<void> {
  try {
    const payload = req.body as AnalysisRequestPayload;
    const { analysis, usedModel } = await analyzeCommunicationWithGemini(payload);
    res.json({
      success: true,
      model: usedModel,
      generatedAt: new Date().toISOString(),
      analysis,
    });
  } catch (err) {
    if (err instanceof ServiceError) {
      res.status(err.statusCode).json({
        success: false,
        error: err.code,
        message: err.message,
      });
      return;
    }

    res.status(500).json({
      success: false,
      error: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred while processing the communication analysis.',
    });
  }
}

export async function postPromptStudio(req: Request, res: Response): Promise<void> {
  try {
    const { data, usedModel } = await generatePromptStudioWithGemini(req.body);
    res.json({
      success: true,
      model: usedModel,
      generatedAt: new Date().toISOString(),
      data,
    });
  } catch (err) {
    if (err instanceof ServiceError) {
      res.status(err.statusCode).json({
        success: false,
        error: err.code,
        message: err.message,
      });
      return;
    }

    res.status(500).json({
      success: false,
      error: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred while generating Prompt Studio examples.',
    });
  }
}
