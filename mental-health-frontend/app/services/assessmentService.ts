const API_URL = "http://localhost:3000/api/assessment";
// ================= GET QUESTIONNAIRE =================
export async function getQuestionnaire() {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  console.log("TOKEN:", token);
 
  const response = await fetch(`${API_URL}/questionnaire`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const contentType = response.headers.get("content-type");
  const text = await response.text();

  console.log("Status:", response.status);
  console.log("URL:", response.url);
  console.log("Content-Type:", contentType);
  console.log("Response:", text);

  if (!response.ok) {
    throw new Error(`Failed to load questionnaire (${response.status})`);
  }

  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Backend returned HTML instead of JSON. Check your API route.");
  }

  return JSON.parse(text);
}

// ================= SUBMIT QUESTIONNAIRE =================
export async function submitQuestionnaire(data: any) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/questionnaire`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const text = await response.text();
  console.log(text);

  if (!response.ok) {
    throw new Error(text);
  }

  return JSON.parse(text);
}
// ================= GET HISTORY =================
export async function getAssessmentHistory() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/history`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(text || "Failed to load history");
  }

  return JSON.parse(text);
}

// ================= GET ANALYSIS =================
export async function getAnalysis() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/analysis`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(text || "Failed to load analysis");
  }

  return JSON.parse(text);
}