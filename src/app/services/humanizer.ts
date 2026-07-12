import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';

@Injectable({
  providedIn: 'root'
})
export class HumanizerService {

  private ai = new GoogleGenAI({
    apiKey: 'Your_key'
  });

  constructor() {}

  async humanize(text: string): Promise<string> {

    const prompt = `
Rewrite the following text so that it sounds completely natural, fluent, and human-written.

Rules:
- Preserve the original meaning.
- Do not add new facts.
- Improve readability.
- Remove robotic wording.
- Return ONLY the rewritten text.

Text:
${text}
`;

    // Models to try in order
    const models = [
      'gemini-3.5-flash',
      'gemini-flash-latest',
      'gemini-3.1-flash-lite',
      'gemini-2.0-flash'
    ];

    let lastError: any;

    for (const model of models) {
      try {

        console.log('Trying model:', model);

        const response = await this.ai.models.generateContent({
          model,
          contents: prompt
        });

        return response.text ?? '';

      } catch (err) {
        console.error(`Model ${model} failed`, err);
        lastError = err;
      }
    }

    throw lastError;
  }

  async listModels() {

    const models = await this.ai.models.list();

    for await (const model of models) {
      console.log(model);
    }

  }

}