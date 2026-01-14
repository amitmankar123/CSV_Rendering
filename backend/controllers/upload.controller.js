import { parseCSV } from "../service/csvParser.service.js";
import Record from "../models/record.model.js";
import Upload from "../models/uploads.model.js";

export const uploadCSV = async (req, res, next) => {
  try {
    const records = await parseCSV(req.file.path);

    const valid = records.filter(r => r.isValid).length;
    const invalid = records.length - valid;

    await Record.insertMany(records);

    const upload = await Upload.create({
      fileName: req.file.originalname,
      totalRecords: records.length,
      validRecords: valid,
      invalidRecords: invalid
    });

    res.status(201).json({ message: "Upload successful", upload });
  } catch (err) {
    next(err);
  }
};
