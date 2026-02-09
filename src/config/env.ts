import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  MONGODB_URI: z.url('Invalid MONGODB_URI format').min(1, 'MONGODB_URI is required'),
  PORT: z.coerce.number().int().positive().default(3000),
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  DB_MAX_POOL_SIZE: z.coerce.number().int().positive().default(10),
  DB_SERVER_SELECTION_TIMEOUT: z.coerce.number().int().positive().default(5000),
  DB_SOCKET_TIMEOUT: z.coerce.number().int().positive().default(30000),
});

const envParse = envSchema.safeParse(process.env);

if (!envParse.success) {
  console.error('Invalid environment variables:', envParse.error.format);
  process.exit(1);
}

export const env = envParse.data;
