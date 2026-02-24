import axios from "axios";

const API_URL =
  "https://vikrantpatiloffice.in:8443/transportmgmtdev/transaction/getAllLRData";

export const getAllLRData = async () => {
  try {
    const response = await axios.get(`${API_URL}/getAllLRData`);
    return response.data;
  } catch (error) {
    console.error("Error fetching LR Data:", error);
    throw error;
  }
};