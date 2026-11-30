import { createHash, timingSafeEqual } from 'node:crypto';
import { createMiddleware } from 'hono/factory';
import { AppError } from './error.middleware.js';

function digest(value: string) {
  return createHash('sha256').update(value).digest();
}

export function hasApiSecret(provided: string | undefined, secret: string) {
  return provided !== undefined && timingSafeEqual(digest(provided), digest(secret));
}

export function requireApiSecret(secret: string) {
  return createMiddleware(async (context, next) => {
    if (!hasApiSecret(context.req.header('x-api-secret'), secret)) {
      throw new AppError(401, 'UNAUTHORIZED', 'A valid x-api-secret header is required');
    }
    await next();
  });
}
