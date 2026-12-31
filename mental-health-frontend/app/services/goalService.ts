const API_URL = "http://localhost:3000/api/goals";

// ================= GET GOALS =================
export async function getGoals() {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const contentType = response.headers.get("content-type");
  const text = await response.text();

  console.log("Status:", response.status);
  console.log("Response:", text);

  if (!response.ok) {
    throw new Error(`Failed to fetch goals (${response.status})`);
  }

  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Server returned HTML instead of JSON");
  }

  const data = JSON.parse(text);

  return data.goals || [];
}

// ================= CREATE GOAL =================
export async function createGoal(
  title: string,
  targetDate: string,
  description = ""
) {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      title,
      description,
      target_date: targetDate,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}

// ================= UPDATE GOAL =================
export async function updateGoal(
  id: number,
  title: string,
  targetDate: string,
  description = "",
  status = "Pending"
) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      title,
      description,
      target_date: targetDate,
      status,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}

// ================= DELETE GOAL =================
export async function deleteGoal(id: number) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}