import axios from "axios";

export const getFoods = async () => {
  const response = await axios.get("http://localhost:3000/api/foods");
  return response.data;
};