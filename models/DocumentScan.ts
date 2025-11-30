/**
 * DocumentScan model for tracking document submissions and scan results
 */

import mongoose, { Schema, type Document } from "mongoose"

export interface IViolation {
  ruleKey: string
  title: string
  severity: "low" | "medium" | "high"
  description: string
  missingFields?: string[]
}

export interface IDocumentScan extends Document {
  uploader: mongoose.Types.ObjectId
  originalFilename: string
  storageLocation: string
  extracted: {
    [key: string]: any
  }
  violations: IViolation[]
  score: number
  severity: "low" | "medium" | "high"
  createdAt: Date
  updatedAt: Date
}

const violationSchema = new Schema({
  ruleKey: String,
  title: String,
  severity: {
    type: String,
    enum: ["low", "medium", "high"],
  },
  description: String,
  missingFields: [String],
})

const documentScanSchema = new Schema<IDocumentScan>(
  {
    uploader: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    originalFilename: {
      type: String,
      required: true,
    },
    storageLocation: {
      type: String,
      required: true,
    },
    extracted: {
      type: Schema.Types.Mixed,
      default: {},
    },
    violations: [violationSchema],
    score: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.models.DocumentScan || mongoose.model<IDocumentScan>("DocumentScan", documentScanSchema)
