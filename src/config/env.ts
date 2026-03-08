import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
    PORT: z.string().default('3000'),
    DATABASE_URL: z.string().default('file:./dev.db'),
    GEMINI_API_KEY: z.string().optional(),
});

const parseEnv = () => {
    const parsed = envSchema.safeParse(process.env);
    if (!parsed.success) {
        console.error('Invalid environment variables:', parsed.error.format());
        process.exit(1);
    }
    return parsed.data;
};

export const env = parseEnv();
