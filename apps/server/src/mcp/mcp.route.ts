import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import type { Hono } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import type { AppEnv } from '../config/env.js';
import { hasApiSecret } from '../middleware/auth.middleware.js';
import type { NewsPipeline } from '../services/ai-pipeline.service.js';
import { createMcpServer } from './mcp-server.js';

export function mountMcp(app: Hono, env: AppEnv, pipeline: NewsPipeline) {
  app.all('/mcp', bodyLimit({ maxSize: 64 * 1024 }), async (context) => {
    context.header('Cache-Control', 'no-store');
    const reject = (message: string, status: 403 | 405) =>
      context.json({ jsonrpc: '2.0', id: null, error: { code: -32000, message } }, status);

    const origin = context.req.header('origin');
    if (origin !== undefined && !env.CORS_ORIGINS.includes(origin)) {
      return reject('Origin is not allowed', 403);
    }
    if (context.req.method !== 'POST') {
      context.header('Allow', 'POST');
      return reject('This stateless server accepts MCP requests through POST', 405);
    }

    const server = createMcpServer(pipeline, hasApiSecret(context.req.header('x-api-secret'), env.API_SECRET));
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });

    try {
      await server.connect(transport);
      return await transport.handleRequest(context.req.raw);
    } finally {
      await server.close();
    }
  });
}
