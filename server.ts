import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

  // API endpoint for live model playground testing
  app.post('/api/generate', async (req, res) => {
    try {
      const { model, prompt, systemInstruction, thinkingLevel, temperature, maxOutputTokens } = req.body;

      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.status(400).json({ 
          error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in your AI Studio secrets or environment.' 
        });
      }

      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required.' });
      }

      // Map model string to valid model ID
      const modelId = model || 'gemini-4-hydrogen';

      const config: any = {
        temperature: temperature !== undefined ? Number(temperature) : 0.7,
        maxOutputTokens: maxOutputTokens ? Number(maxOutputTokens) : 4096,
      };

      if (systemInstruction) {
        config.systemInstruction = systemInstruction;
      }

      if (thinkingLevel && thinkingLevel !== 'default') {
        // Configure thinking budget / level if supported by model
        config.thinkingConfig = {
          thinkingBudget: thinkingLevel === 'xhigh' ? 32768 : thinkingLevel === 'high' ? 16384 : thinkingLevel === 'medium' ? 8192 : 2048
        };
      }

      const startTime = Date.now();
      const response = await ai.models.generateContent({
        model: modelId,
        contents: prompt,
        config,
      });
      const durationMs = Date.now() - startTime;

      const text = response.text || '';
      const usageMetadata = response.usageMetadata || {
        promptTokenCount: Math.round(prompt.length / 4),
        candidatesTokenCount: Math.round(text.length / 4),
        totalTokenCount: Math.round((prompt.length + text.length) / 4)
      };

      res.json({
        text,
        usageMetadata,
        durationMs,
        model: modelId,
      });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.status(500).json({ error: err.message || 'Internal server error during Gemini generation.' });
    }
  });

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
