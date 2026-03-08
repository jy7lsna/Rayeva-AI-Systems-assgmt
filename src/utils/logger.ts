import fs from 'fs';
import path from 'path';

const logDir = path.join(__dirname, '../../logs');

if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

export const aiLogger = {
    info: (message: string, meta?: any) => {
        const logEntry = `[${new Date().toISOString()}] INFO: ${message} - ${meta ? JSON.stringify(meta) : ''}\n`;
        fs.appendFileSync(path.join(logDir, 'ai.log'), logEntry);
        console.log(`[AI INFO] ${message}`);
    },
    error: (message: string, error?: any) => {
        const logEntry = `[${new Date().toISOString()}] ERROR: ${message} - ${error ? JSON.stringify(error) : ''}\n`;
        fs.appendFileSync(path.join(logDir, 'ai-error.log'), logEntry);
        console.error(`[AI ERROR] ${message}`, error);
    }
};
