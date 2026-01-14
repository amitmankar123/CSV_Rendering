import { BASE_URL } from "./config";

export const fetchRecords = async (params = {}) => {
  const query = new URLSearchParams(params).toString();

  const response = await fetch(`${BASE_URL}/records?${query}`);

  if (!response.ok) {
    throw new Error("Failed to fetch records");
  }

  return response.json();
};
