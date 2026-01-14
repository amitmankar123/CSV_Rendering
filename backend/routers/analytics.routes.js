import express from "express";
import { analyticsSummary } from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/summary", analyticsSummary);

export default router;
