import { BASE_URL } from "./config";

export const fetchAnalytics = async () => {
  const response = await fetch(`${BASE_URL}/analytics/summary`);

  if (!response.ok) {
    throw new Error("Failed to fetch analytics");
  }

  return response.json();
};
