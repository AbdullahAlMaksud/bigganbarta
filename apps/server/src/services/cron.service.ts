import cron from 'node-cron';
import type { AppEnv } from '../config/env.js';
import { AppError } from '../middleware/error.middleware.js';
import type { NewsPipeline } from './ai-pipeline.service.js';

export function schedulePipeline(env: AppEnv, pipeline: NewsPipeline) {
  return cron.schedule(env.PIPELINE_CRON, async () => {
    try {
      const refresh = await pipeline.ensureFresh();
      console.info('Scheduled news refresh checked', { started: refresh.started, reason: refresh.reason });
    } catch (error) {
      if (error instanceof AppError && error.code === 'PIPELINE_RUNNING') return;
      console.error('Scheduled news pipeline failed', {
        errorType: error instanceof AppError ? error.code : error instanceof Error ? error.name : 'Unknown',
      });
    }
  }, { name: 'daily-news', timezone: env.PIPELINE_TIMEZONE, noOverlap: true });
}
