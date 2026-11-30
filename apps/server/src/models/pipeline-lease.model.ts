import { Schema, model } from 'mongoose';

const schema = new Schema({
  _id: { type: String, required: true },
  owner: { type: String, required: true },
  expiresAt: { type: Date, required: true },
}, { versionKey: false });

export const PipelineLeaseModel = model('PipelineLease', schema);
