import mongoose from 'mongoose';
import { ArticleModel } from '../models/article.model.js';
import { PipelineLeaseModel } from '../models/pipeline-lease.model.js';
import { SourceModel } from '../models/source.model.js';
import { PipelineJobModel } from '../models/pipeline-job.model.js';

export async function connectDatabase(uri: string) {
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 15000,
    autoIndex: false,
    bufferCommands: false,
  });

  // Keep each translated original unique while allowing coverage links across translations.
  await ArticleModel.collection.createIndex({ 'translatedSource.url': 1 }, {
    unique: true, partialFilterExpression: { 'translatedSource.url': { $type: 'string' } },
  });
  const indexes = await ArticleModel.collection.indexes();
  if (indexes.some((index) => index.name === 'originalSources.url_1' && index.unique)) {
    try {
      await ArticleModel.collection.dropIndex('originalSources.url_1');
    } catch (error) {
      if (!(typeof error === 'object' && error && 'code' in error && error.code === 27)) throw error;
    }
  }
  await Promise.all([
    ArticleModel.createIndexes(),
    SourceModel.createIndexes(),
    PipelineJobModel.createIndexes(),
    PipelineLeaseModel.init(),
  ]);
}

export function disconnectDatabase() {
  return mongoose.disconnect();
}

export function databaseIsConnected() {
  return mongoose.connection.readyState === 1;
}

export function databaseStartupHint(error: unknown) {
  if (typeof error !== 'object' || error === null) return undefined;

  if ('syscall' in error && (error.syscall === 'querySrv' || error.syscall === 'queryTxt')) {
    return 'MongoDB DNS lookup failed. In Atlas Connect > Drivers, turn off SRV Connection String and use the standard mongodb:// URI.';
  }
  if ('code' in error && error.code === 18) {
    return 'MongoDB authentication failed. Check the database username, password, and authSource.';
  }
  if ('name' in error && (error.name === 'MongooseServerSelectionError' || error.name === 'MongoServerSelectionError')) {
    return 'Could not reach MongoDB. Check the database is running and reachable. For Atlas, check the IP Access List.';
  }
  return undefined;
}
