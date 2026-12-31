import axios from "axios";

const API_URL = "http://localhost:3000/api/emotional-assessment";

// Start Assessment
export const startAssessment = async (userId: string, token: string) => {
  const response = await axios.post(
    `${API_URL}/start`,
    { user_id: userId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Get Questions
export const getStageQuestions = async (
  stage: number,
  token: string
) => {
  const response = await axios.get(
    `${API_URL}/questions/${stage}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Submit Answer
export const submitAnswer = async (
  data: any,
  token: string
) => {
  const response = await axios.post(
    `${API_URL}/answer`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// Complete Assessment
export const completeAssessment = async (
  sessionId: number,
  token: string
) => {
  const response = await axios.post(
    `${API_URL}/complete`,
    {
      session_id: sessionId,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};