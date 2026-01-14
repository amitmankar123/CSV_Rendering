import Record from "../models/record.model.js";

export const getSummary = async () => {
  const total = await Record.countDocuments();
  const valid = await Record.countDocuments({ isValid: true });
  const completed = await Record.countDocuments({ status: "completed" });

  return {
    totalRecords: total,
    validRecords: valid,
    inconsistencyRate: (((total - valid) / total) *100).toFixed(2) || 0,
    completionEfficiency: ((completed / total) * 100).toFixed(2)|| 0
  };
};
