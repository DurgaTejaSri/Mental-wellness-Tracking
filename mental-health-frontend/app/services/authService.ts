const API_URL = "http://localhost:3000/api/auth";

export async function login(email: string, password: string) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login Failed");
  }

  // ✅ Save JWT token
  localStorage.setItem("token", data.token);

  // (Optional) Save user details
  if (data.user) {
    localStorage.setItem("user", JSON.stringify(data.user));
  }

  return data;
}