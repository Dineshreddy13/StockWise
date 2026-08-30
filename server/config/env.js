import dotenv from 'dotenv';
dotenv.config();

export const {
    PORT,
    NODE_ENV,
    DB_URI,
    JWT_SECRET, JWT_EXPIRES_IN,
    FINNHUB_BASE_URL,
    FINNHUB_API_KEY,
    EMAIL_USER,
    EMAIL_PASS,
    REDIS_URL,
    CLIENT_URL,
    RESEND_API_KEY
} = process.env;
