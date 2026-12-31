"use client";

import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  profile: any;
  onSave: (data: any) => Promise<void>;
};

export default function EditProfileModal({
  open,
  onClose,
  profile,
  onSave,
}: Props) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    dob: "",
  });

  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState("/default-avatar.png");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || "",
        email: profile.email || "",
        age: profile.age || "",
        gender: profile.gender || "",
        dob: profile.dob
          ? new Date(profile.dob).toISOString().split("T")[0]
          : "",
      });

      if (profile.photo) {
        setPreview(`http://localhost:3000/uploads/${profile.photo}`);
      } else {
        setPreview("/default-avatar.png");
      }
    }
  }, [profile]);

  if (!open) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      setPhoto(file);

      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("age", form.age);
      formData.append("gender", form.gender);
      formData.append("dob", form.dob);

      if (photo) {
        formData.append("photo", photo);
      }

      await onSave(formData);

      alert("Profile updated successfully.");

      onClose();
    } catch (error: any) {
      console.error(error);
      console.log(error.response?.data);
      alert(JSON.stringify(error.response?.data));
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-8">

        <h2 className="text-3xl font-bold text-blue-600 mb-6">
          Edit Profile
        </h2>

        <div className="flex flex-col items-center mb-6">

          <img
            src={preview}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-blue-600 object-cover"
          />

          <input
            type="file"
            accept="image/*"
            className="mt-4"
            onChange={handlePhotoChange}
          />

        </div>

        <div className="space-y-4">

          <div>
            <label className="font-semibold">Name</label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Email</label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Age</label>

            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Gender</label>

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="font-semibold">Date of Birth</label>

            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            />
          </div>

        </div>

        <div className="flex justify-end gap-4 mt-8">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-lg bg-gray-400 text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-3 rounded-lg bg-blue-600 text-white"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>

        </div>

      </div>

    </div>
  );
}