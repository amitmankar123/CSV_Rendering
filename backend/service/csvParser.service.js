import fs from "fs";
import csv from "csv-parser";
import { cleanRecord } from "./dataCleaner.service.js";

export const parseCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    const records = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => records.push(cleanRecord(row)))
      .on("end", () => resolve(records))
      .on("error", reject);
  });
};
