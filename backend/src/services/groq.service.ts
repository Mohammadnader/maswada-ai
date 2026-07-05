import axios from 'axios';
import { config } from '../config/env';
import { AppError } from '../middlewares/errorHandler';

class GroqService {
  private getHeaders() {
    if (!config.groq.apiKey) {
      throw new AppError(500, 'GROQ_API_KEY is required but not configured.');
    }
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.groq.apiKey}`
    };
  }

  private async makeRequest(messages: any[], maxTokens: number = 1000): Promise<string> {
    try {
      const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model: config.groq.model,
          messages,
          max_tokens: maxTokens,
          temperature: 0.7,
        },
        { headers: this.getHeaders() }
      );

      return response.data.choices[0]?.message?.content || 'No response generated';
    } catch (error: any) {
      console.error('Groq API Error:', error.response?.data || error.message);
      throw new AppError(502, 'Failed to communicate with Groq AI API');
    }
  }

  async summarize(text: string): Promise<string> {
    const messages = [
      {
        role: 'system',
        content: `You are a helpful assistant that summarizes text concisely. Always respond in the same language as the input text.`
      },
      {
        role: 'user',
        content: `Please summarize the following text:\n\n${text}`
      }
    ];
    return this.makeRequest(messages, 500);
  }

  async rewrite(text: string, mode: 'comedy' | 'formal' | 'casual'): Promise<string> {
    const modeInstructions = {
      comedy: 'Rewrite it in a humorous, witty, and entertaining tone. Add comedic elements while keeping the main message.',
      formal: 'Rewrite it in a formal, professional tone.',
      casual: 'Rewrite it in a casual, conversational tone.',
    };

    const messages = [
      {
        role: 'system',
        content: `You are a helpful assistant that rewrites text. ${modeInstructions[mode]} Always respond in the same language as the input text.`
      },
      {
        role: 'user',
        content: `Please rewrite the following text:\n\n${text}`
      }
    ];
    return this.makeRequest(messages, 1000);
  }

  async translate(text: string): Promise<string> {
    const messages = [
      {
        role: 'system',
        content: `You are a professional translator. Detect the language of the input text:
- If the text is in English, translate it to Arabic.
- If the text is in Arabic, translate it to English.
Maintain the original meaning, tone, and style. Only provide the translation, no explanations.`
      },
      {
        role: 'user',
        content: text
      }
    ];
    return this.makeRequest(messages, 1000);
  }
}

export const groqService = new GroqService();
