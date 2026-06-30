import { z } from "zod";

const envSchema = z.object({
  VITE_ZOOD_API_BASE_URL: z.string().url().optional(),
});

export const env = envSchema.parse({
  VITE_ZOOD_API_BASE_URL: import.meta.env.VITE_ZOOD_API_BASE_URL,
});
