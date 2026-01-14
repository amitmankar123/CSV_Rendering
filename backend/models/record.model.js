import mongoose from "mongoose";

const recordSchema = new mongoose.Schema(
  {
    taskName: String,
    category: String,
    duration: Number,
    date: Date,
    
    status: String,
    isValid: { type: Boolean, default: true },
    note: String
  },
  { timestamps: true }
);

export default mongoose.model("Record", recordSchema);
