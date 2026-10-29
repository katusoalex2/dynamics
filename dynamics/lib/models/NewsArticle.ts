import mongoose, { Document, Model, Schema } from 'mongoose';

export interface INewsArticle extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  imageUrl?: string;
  isPublished: boolean;
  publishedAt?: Date;
  author?: mongoose.Types.ObjectId;
}

// News article schema for Luna Dynamics
const newsArticleSchema = new Schema<INewsArticle>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, default: '' },
    content: { type: String, default: '' },
    category: { type: String, default: 'Company' },
    imageUrl: { type: String },
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const NewsArticle: Model<INewsArticle> =
  mongoose.models.NewsArticle || mongoose.model<INewsArticle>('NewsArticle', newsArticleSchema);

export default NewsArticle;
