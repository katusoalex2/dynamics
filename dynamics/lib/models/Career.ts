import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ICareer extends Document {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  isActive: boolean;
}

const careerSchema = new Schema<ICareer>(
  {
    title: { type: String, required: true },
    department: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, required: true, default: 'Full-time' },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Career: Model<ICareer> = mongoose.models.Career || mongoose.model<ICareer>('Career', careerSchema);

export default Career;
