"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";
import {
  getProfile,
  updateProfile,
  changePassword,
} from "../services/profileService";

import EditProfileModal from "../components/EditProfileModel";
import ChangePasswordModal from "../components/ChangePasswordModel";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
  try {
    const response = await getProfile();

    console.log("API Response:", response);
    console.log("Profile Data:", response.data);

    setProfile(response.data);
   } catch (error) {
  console.error(error);

  Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
  }).fire({
    icon: "error",
    title: "Failed to load profile!",
  });
}
    finally {
    setLoading(false);
  }
};

  const handleUpdateProfile = async (data: any) => {
    try {
      await updateProfile(data);

      Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
})
.fire({
  icon: "success",
  title: "Profile updated successfully!",
});

      loadProfile();

      setEditOpen(false);
    
  } catch (error) {
  console.error(error);

  Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
  }).fire({
    icon: "error",
    title: "Failed to update profile!",
  });
}
  };

  const handleChangePassword = async (data: any) => {
    try {
      await changePassword(data);

      Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
}).fire({
  icon: "success",
  title: "Password changed successfully!",
});

      setPasswordOpen(false);
    } catch (error) {
  console.error(error);

  Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
  }).fire({
    icon: "error",
    title: "Failed to change password!",
  });
}
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />

        <main className="flex-1">
          <Navbar />

          <div className="flex justify-center items-center h-[80vh]">
            <h1 className="text-3xl font-bold text-blue-600">
              Loading Profile...
            </h1>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1">
        <Navbar />

        <div className="p-8 flex justify-center">
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-3xl">
            <h1 className="text-4xl font-bold text-blue-600 mb-8 text-center">
              👤 My Profile
            </h1>

            <div className="flex justify-center mb-8">
              <img
                src={
                  profile?.photo
                    ? `http://localhost:3000/${profile.photo}`
                    : "/default-avatar.png"
                }
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-blue-600 object-cover"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-semibold text-gray-600">
                  Full Name
                </label>

                <p className="mt-2 border rounded-lg p-3">
                  {profile?.name || "Enter Full Name"}
                </p>
              </div>

              <div>
                <label className="font-semibold text-gray-600">
                  Email
                </label>

                <p className="mt-2 border rounded-lg p-3">
                  {profile?.email || "Enter Email"}
                </p>
              </div>

              <div>
                <label className="font-semibold text-gray-600">
                  Age
                </label>

                <p className="mt-2 border rounded-lg p-3">
                  {profile?.age || "Enter Age"}
                </p>
              </div>

              <div>
                <label className="font-semibold text-gray-600">
                  Gender
                </label>

                <p className="mt-2 border rounded-lg p-3">
                  {profile?.gender || "Enter Gender"}
                </p>
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold text-gray-600">
                  Date of Birth
                </label>

                <p className="mt-2 border rounded-lg p-3">
                  {profile?.dob
                    ? new Date(profile.dob).toLocaleDateString()
                    : "Select Date of Birth"}
                </p>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => setEditOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
              >
                Edit Profile
              </button>

              <button
                onClick={() => setPasswordOpen(true)}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>

        <EditProfileModal
          open={editOpen}
          onClose={() => setEditOpen(false)}
          profile={profile}
          onSave={handleUpdateProfile}
        />

        <ChangePasswordModal
          open={passwordOpen}
          onClose={() => setPasswordOpen(false)}
          onChangePassword={handleChangePassword}
        />
      </main>
    </div>
  );
}