import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IProject extends Document {
  order: number;
  title: string;
  category: string;
  client: string;
  image: string;
  summary: string;
  outcomes: string[];
  desc: string;
  isActive: boolean;
}

const projectSchema = new Schema<IProject>(
  {
    order: { type: Number, required: true, default: 0 },
    title: { type: String, required: true },
    category: { type: String, required: true },
    client: { type: String, required: true },
    image: { type: String, required: true },
    summary: { type: String, required: true },
    outcomes: [{ type: String }],
    desc: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', projectSchema);

export default Project;
