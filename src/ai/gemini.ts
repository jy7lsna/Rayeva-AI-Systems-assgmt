import { GoogleGenAI } from '@google/genai';
import { env } from '../config/env';

// Initialize the Google Gemini client
export const gemini = new GoogleGenAI({
    apiKey: env.GEMINI_API_KEY || 'dummy_key_to_init',
});
