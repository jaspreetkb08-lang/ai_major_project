import { Request, Response, NextFunction } from 'express';

export interface AnalysisRequestPayload {
  communicationType: string;
  audience: string;
  purpose: string;
  confidentialityLevel: string;
  outputFormat: string;
  additionalInstructions?: string;
}

const VALID_CONFIDENTIALITY_LEVELS = [
  'Public',
  'Internal',
  'Confidential',
  'Highly Confidential',
];

export function validateAnalysisRequest(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const body = req.body as Partial<AnalysisRequestPayload> | undefined;

  if (!body || typeof body !== 'object') {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Request body must be a valid JSON object.',
    });
    return;
  }

  const missingFields: string[] = [];

  const communicationType = typeof body.communicationType === 'string' ? body.communicationType.trim() : '';
  const audience = typeof body.audience === 'string' ? body.audience.trim() : '';
  const purpose = typeof body.purpose === 'string' ? body.purpose.trim() : '';
  const confidentialityLevel =
    typeof body.confidentialityLevel === 'string' ? body.confidentialityLevel.trim() : '';
  const outputFormat = typeof body.outputFormat === 'string' ? body.outputFormat.trim() : '';

  if (!communicationType) missingFields.push('Communication Type');
  if (!audience) missingFields.push('Audience');
  if (!purpose) missingFields.push('Purpose of Communication');
  if (!confidentialityLevel) missingFields.push('Confidentiality Level');
  if (!outputFormat) missingFields.push('Required Output Format');

  if (missingFields.length > 0) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: `Missing required fields: ${missingFields.join(', ')}.`,
      missingFields,
    });
    return;
  }

  if (!VALID_CONFIDENTIALITY_LEVELS.includes(confidentialityLevel)) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: `Confidentiality Level must be one of: ${VALID_CONFIDENTIALITY_LEVELS.join(', ')}.`,
    });
    return;
  }

  req.body = {
    communicationType: communicationType.slice(0, 200),
    audience: audience.slice(0, 200),
    purpose: purpose.slice(0, 300),
    confidentialityLevel,
    outputFormat: outputFormat.slice(0, 200),
    additionalInstructions:
      typeof body.additionalInstructions === 'string'
        ? body.additionalInstructions.trim().slice(0, 3000)
        : '',
  };

  next();
}

export function validatePromptStudioRequest(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const body = req.body as Record<string, unknown> | undefined;

  if (!body || typeof body !== 'object') {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Request body must be a valid JSON object.',
    });
    return;
  }

  const communicationType =
    typeof body.communicationType === 'string' ? body.communicationType.trim() : '';
  const audience = typeof body.audience === 'string' ? body.audience.trim() : '';
  const purpose = typeof body.purpose === 'string' ? body.purpose.trim() : '';
  const tone = typeof body.tone === 'string' ? body.tone.trim() : '';
  const outputRequirements =
    typeof body.outputRequirements === 'string' ? body.outputRequirements.trim() : '';
  const scenarioTitle =
    typeof body.scenarioTitle === 'string' ? body.scenarioTitle.trim() : '';

  if (!communicationType || !audience || !purpose) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Communication type, audience, and purpose are required for Prompt Studio.',
    });
    return;
  }

  req.body = {
    scenarioTitle: scenarioTitle.slice(0, 200),
    communicationType: communicationType.slice(0, 200),
    audience: audience.slice(0, 200),
    purpose: purpose.slice(0, 300),
    tone: (tone || 'Professional and clear').slice(0, 150),
    outputRequirements: (outputRequirements || 'Clear, structured draft').slice(0, 300),
  };

  next();
}
