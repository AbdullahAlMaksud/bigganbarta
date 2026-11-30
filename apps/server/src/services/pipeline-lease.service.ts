import { randomUUID } from 'node:crypto';
import { PipelineLeaseModel } from '../models/pipeline-lease.model.js';
import { AppError, isDuplicateKey } from '../middleware/error.middleware.js';

const LEASE_ID = 'daily-news';

export async function withPipelineLease<T>(
  leaseSeconds: number,
  shutdown: AbortSignal,
  run: (signal: AbortSignal) => Promise<T>,
) {
  shutdown.throwIfAborted();
  const owner = randomUUID();
  const ownerFilter = { _id: LEASE_ID, owner };
  const leaseMs = leaseSeconds * 1000;
  const expiresAt = () => new Date(Date.now() + leaseMs);
  const lostLease = new AbortController();
  const signal = AbortSignal.any([shutdown, lostLease.signal]);

  try {
    await PipelineLeaseModel.updateOne(
      { _id: LEASE_ID, expiresAt: { $lte: new Date() } },
      { $set: { owner, expiresAt: expiresAt() } },
      { upsert: true },
    );
  } catch (error) {
    if (isDuplicateKey(error)) throw new AppError(409, 'PIPELINE_RUNNING', 'A pipeline run is already in progress');
    throw error;
  }

  let heartbeat: Promise<void> | undefined;
  const timer = setInterval(() => {
    if (heartbeat || signal.aborted) return;
    heartbeat = PipelineLeaseModel.updateOne(
      { ...ownerFilter, expiresAt: { $gt: new Date() } },
      { $set: { expiresAt: expiresAt() } },
    ).then(({ matchedCount }) => {
      if (!matchedCount) throw new Error('Pipeline lease expired');
    }).catch(() => {
      lostLease.abort(new AppError(503, 'PIPELINE_LEASE_LOST', 'Pipeline lease could not be renewed'));
    }).finally(() => {
      heartbeat = undefined;
    });
  }, leaseMs / 3);
  timer.unref();

  try {
    return await run(signal);
  } finally {
    clearInterval(timer);
    await heartbeat;
    try {
      await PipelineLeaseModel.deleteOne(ownerFilter);
    } catch {
      console.error('Could not release pipeline lease. It will expire automatically.');
    }
  }
}
