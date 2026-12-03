import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  disciplines: ('Design' | 'Development')[];
  showcaseDisciplines: ('Design' | 'Development')[];
  image: string;
  images: string[];
  projectUrl?: string;
  featured: boolean;
  order: number;
  createdAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    challenge: { type: String, required: true },
    solution: { type: String, required: true },
    technologies: [{ type: String }],
    disciplines: [{ type: String, enum: ['Design', 'Development'] }],
    showcaseDisciplines: [{ type: String, enum: ['Design', 'Development'] }],
    image: { type: String, required: true },
    images: [{ type: String }],
    projectUrl: { type: String },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
