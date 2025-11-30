/**
 * Compliance Rule model
 * Stores deterministic rules for compliance checking
 */

import mongoose, { Schema, type Document } from "mongoose"

export interface IRule extends Document {
  key: string
  title: string
  category: string
  type: "deterministic"
  data: {
    required_fields?: string[]
    [key: string]: any
  }
  severity: "low" | "medium" | "high"
  lastUpdated: Date
  createdAt: Date
}

const ruleSchema = new Schema<IRule>(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["GST", "FSSAI", "Labour", "Fire Safety", "Licensing", "Environmental", "Banking"],
    },
    type: {
      type: String,
      enum: ["deterministic"],
      default: "deterministic",
    },
    data: {
      type: Schema.Types.Mixed,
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

export default mongoose.models.Rule || mongoose.model<IRule>("Rule", ruleSchema)
