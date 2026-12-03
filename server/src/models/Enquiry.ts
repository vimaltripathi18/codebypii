import mongoose, { Document, Schema } from 'mongoose';

export interface EnquiryDocument extends Document {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget: string;
  description: string;
  status: 'new' | 'read' | 'closed';
  createdAt: Date;
}

const enquirySchema = new Schema<EnquiryDocument>({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  company: { type: String, trim: true, maxlength: 100 },
  projectType: { type: String, required: true, trim: true, maxlength: 100 },
  budget: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  status: { type: String, enum: ['new', 'read', 'closed'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<EnquiryDocument>('Enquiry', enquirySchema);
