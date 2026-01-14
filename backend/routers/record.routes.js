import express from "express";
import { getRecords, addNote } from "../controllers/record.controller.js";

const router = express.Router();

router.get("/", getRecords);
router.patch("/:id/note", addNote);

export default router;
