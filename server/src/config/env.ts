import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load from server/.env first, then workspace root .env if present
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const rawApiKey = process.env.GEMINI_API_KEY?.trim() || '';
const isPlaceholderKey =
  !rawApiKey ||
  rawApiKey === 'your_gemini_api_key_here' ||
  rawApiKey.toLowerCase().includes('replace_me');

export const env = {
  port: Number(process.env.PORT) || 5001,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  geminiApiKey: isPlaceholderKey ? '' : rawApiKey,
  geminiModel: process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite',
  isGeminiConfigured: !isPlaceholderKey,
};
