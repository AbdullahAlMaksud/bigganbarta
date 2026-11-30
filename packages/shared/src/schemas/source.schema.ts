import { z } from 'zod';

export const webUrlSchema = z.url({ protocol: /^https?$/ }).max(2048).refine((value) => {
  const url = new URL(value);
  return !url.username && !url.password;
}, 'URLs must not contain credentials');

export const sourceInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  url: webUrlSchema,
});

export const sourceSchema = sourceInputSchema.extend({
  id: z.string().regex(/^[a-f\d]{24}$/i),
  isActive: z.boolean(),
});

export const originalSourceSchema = z.object({
  name: sourceInputSchema.shape.name,
  url: webUrlSchema,
});

export type SourceInput = z.infer<typeof sourceInputSchema>;
export type Source = z.infer<typeof sourceSchema>;
export type OriginalSource = z.infer<typeof originalSourceSchema>;
