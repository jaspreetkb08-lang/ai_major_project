import { Router } from 'express';
import {
  getHealth,
  getTools,
  postAnalyze,
  postPromptStudio,
} from '../controllers/analysisController.js';
import {
  validateAnalysisRequest,
  validatePromptStudioRequest,
} from '../middleware/validateRequest.js';

const router = Router();

router.get('/health', getHealth);
router.get('/tools', getTools);
router.post('/analyze', validateAnalysisRequest, postAnalyze);
router.post('/prompt-studio', validatePromptStudioRequest, postPromptStudio);

export default router;
