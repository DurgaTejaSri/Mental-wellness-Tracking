import axios from "axios";

// Base URLs
const USER_API = "http://localhost:3000/api/user";
const PROFILE_API = "http://localhost:3000/api/user/profile";

// ================= GET PROFILE =================
export const getProfile = async () => {
  const token = localStorage.getItem("token");

  console.log("TOKEN:", token);

  try {
    const response = await axios.get(PROFILE_API, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log("Status:", error.response?.status);
    console.log("Response:", error.response?.data);
    throw error;
  }
};

// ================= UPDATE PROFILE =================
export const updateProfile = async (formData: FormData) => {
  const token = localStorage.getItem("token");

  try {
    const response = await axios.put(PROFILE_API, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.log("Update Profile Error:", error.response?.data);
    throw error;
  }
};

// ================= CHANGE PASSWORD =================
export const changePassword = async (passwordData: any) => {
  const token = localStorage.getItem("token");

  try {
    const response = await axios.put(
      `${USER_API}/change-password`,
      passwordData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.log("Change Password Error:", error.response?.data);
    throw error;
  }
};