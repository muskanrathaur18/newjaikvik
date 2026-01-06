import mongoose, { Document, Schema } from "mongoose";

export interface IApplication extends Document {
  name: string;
  phone: string;
  email: string;
  position: string;
  message: string;
  resumeUrl: string; // file path/url
  createdAt: Date;
  updatedAt: Date;
}

const applicationSchema = new Schema<IApplication>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    position: { type: String, required: true },
    message: { type: String, required: true },
    resumeUrl: { type: String, required: true },
  },
  { timestamps: true }
);

export const Application = mongoose.model<IApplication>(
  "Application",
  applicationSchema
);
