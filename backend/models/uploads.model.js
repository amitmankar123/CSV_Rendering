import mongoose from "mongoose";

const uploadSchema = new mongoose.Schema(
  {
    fileName: String,
    totalRecords: Number,
    validRecords: Number,
    invalidRecords: Number
  },
  { timestamps: true }
);

export default mongoose.model("Upload", uploadSchema);
