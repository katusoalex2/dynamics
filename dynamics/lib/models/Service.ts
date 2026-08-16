import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IService extends Document {
  order: number;
  name: string;
  category: string;
  color: string;
  summary: string;
  details: string;
  steps: string[];
  outcomes: string[];
  isActive: boolean;
}

const serviceSchema = new Schema<IService>(
  {
    order: { type: Number, required: true, default: 0 },
    name: { type: String, required: true },
    category: { type: String, required: true },
    color: { type: String, required: true, default: '#1240AB' },
    summary: { type: String, required: true },
    details: { type: String, required: true },
    steps: [{ type: String }],
    outcomes: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Service: Model<IService> = mongoose.models.Service || mongoose.model<IService>('Service', serviceSchema);

export default Service;
