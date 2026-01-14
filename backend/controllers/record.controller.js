import Record from "../models/record.model.js";

export const getRecords = async (req, res) => {
  const { search, category, status } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (status) filter.status = status;
  if (search) filter.taskName = { $regex: search, $options: "i" };

  const records = await Record.find(filter);
  res.json(records);
};

export const addNote = async (req, res) => {
  const record = await Record.findByIdAndUpdate(
    req.params.id,
    { note: req.body.note },
    { new: true }
  );
  res.json(record);
};
