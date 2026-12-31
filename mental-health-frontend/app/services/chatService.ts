import axios from "axios";

const API = "http://localhost:3000/api/chat";

export const sendMessage = async (message: string) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(
    API,
    { message },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};