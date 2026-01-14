import { getSummary } from "../service/analytics.service.js";

export const analyticsSummary = async (req, res) => {
  const data = await getSummary();
  res.json(data);
};
