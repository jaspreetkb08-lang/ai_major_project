import app from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`CommuniSelect server running on http://localhost:${env.port}`);
  console.log(
    `Gemini API configured: ${env.isGeminiConfigured ? `Yes (${env.geminiModel})` : 'No — set GEMINI_API_KEY in .env'}`
  );
});
