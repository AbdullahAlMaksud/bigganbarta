import { Schema, model } from 'mongoose';

const schema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  url: { type: String, required: true, unique: true, maxlength: 2048 },
  isActive: { type: Boolean, required: true, default: true },
}, { timestamps: true });

schema.index({ isActive: 1, _id: 1 });

export const SourceModel = model('Source', schema);
