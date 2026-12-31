"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaBell,
  FaSearch,
  FaSignOutAlt,
  FaCamera,
  FaUser,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

import { getProfile } from "../services/profileService";

interface NavbarProps {
  search?: string;
  setSearch?: React.Dispatch<React.SetStateAction<string>>;
}

interface User {
  name: string;
  email?: string;
  photo?: string;
}

export default function Navbar({
  search = "",
  setSearch,
}: NavbarProps) {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // ==========================================
  // LOAD PROFILE
  // ==========================================

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const response = await getProfile();

        console.log(
          "NAVBAR PROFILE RESPONSE:",
          response.data
        );

        setUser(response.data);
      } catch (error) {
        console.error(
          "Failed to load navbar profile:",
          error
        );

        const storedUser =
          localStorage.getItem("user");

        if (storedUser) {
          try {
            setUser(JSON.parse(storedUser));
          } catch (error) {
            console.error(
              "Invalid stored user:",
              error
            );
          }
        }
      }
    };

    loadUserProfile();
  }, []);

  // ==========================================
  // PROFILE IMAGE
  // ==========================================

  const profileImage = user?.photo
    ? `http://localhost:3000/${user.photo}`
    : "/default-avatar.png";

  // ==========================================
  // PROFILE CLICK
  // ==========================================

  const handleProfileClick = () => {
    setProfileMenuOpen(!profileMenuOpen);
  };

  // ==========================================
  // VIEW PROFILE
  // ==========================================

  const handleViewProfile = () => {
    setProfileMenuOpen(false);
    router.push("/profile");
  };

  // ==========================================
  // CHANGE PHOTO
  // ==========================================

  const handleChangePhoto = () => {
    setProfileMenuOpen(false);
    fileInputRef.current?.click();
  };

  // ==========================================
  // FILE SELECTED
  // ==========================================

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) return;

    console.log(
      "Selected profile image:",
      file
    );

    const imageUrl =
      URL.createObjectURL(file);

    setUser((previousUser) => {
      if (!previousUser) {
        return previousUser;
      }

      return {
        ...previousUser,
        photo: imageUrl,
      };
    });

    alert(
      "Image selected successfully. Upload API needs to be connected."
    );
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <header
      className="
        w-full
        min-w-0
        bg-white
        shadow-md
        flex
        items-center
        justify-between
        gap-3
        px-3
        sm:px-5
        lg:px-8
        py-3
        min-h-[80px]
      "
    >

      {/* =====================================
          SEARCH
      ===================================== */}

      <div
        className="
          flex
          items-center
          bg-gray-100
          rounded-xl
          px-3
          sm:px-4
          py-2
          sm:py-3
          flex-1
          min-w-0
          max-w-[420px]
        "
      >
        <FaSearch
          className="
            text-gray-500
            text-base
            sm:text-lg
            flex-shrink-0
          "
        />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) =>
            setSearch?.(e.target.value)
          }
          className="
            bg-transparent
            outline-none
            ml-2
            sm:ml-3
            w-full
            min-w-0
            text-sm
            sm:text-base
            text-gray-700
          "
        />
      </div>

      {/* =====================================
          RIGHT SIDE
      ===================================== */}

      <div
        className="
          flex
          items-center
          gap-2
          sm:gap-4
          lg:gap-6
          flex-shrink-0
        "
      >

        {/* =====================================
            NOTIFICATION
        ===================================== */}

        <button
          type="button"
          className="relative flex-shrink-0"
        >
          <FaBell
            className="
              text-lg
              sm:text-xl
              lg:text-2xl
              text-gray-600
              hover:text-blue-600
              cursor-pointer
            "
          />
        </button>

        {/* =====================================
            PROFILE
        ===================================== */}

        <div className="relative">

          <div
            onClick={handleProfileClick}
            className="
              flex
              items-center
              gap-2
              sm:gap-3
              cursor-pointer
              select-none
            "
          >

            {/* PROFILE IMAGE */}

            <img
              src={profileImage}
              alt="Profile"
              className="
                w-9
                h-9
                sm:w-11
                sm:h-11
                lg:w-12
                lg:h-12
                rounded-full
                object-cover
                border-2
                border-blue-500
                cursor-pointer
                flex-shrink-0
              "
            />

            {/* NAME */}

            <div className="hidden sm:block min-w-0">
              <p
                className="
                  font-semibold
                  text-gray-800
                  text-sm
                  lg:text-base
                  truncate
                  max-w-[120px]
                  lg:max-w-[160px]
                "
              >
                {user?.name || "User"}
              </p>

              <p
                className="
                  text-xs
                  lg:text-sm
                  text-gray-500
                "
              >
                Welcome Back
              </p>
            </div>
          </div>

          {/* =================================
              PROFILE MENU
          ================================= */}

          {profileMenuOpen && (
            <div
              className="
                absolute
                right-0
                top-14
                sm:top-16
                w-52
                sm:w-56
                bg-white
                rounded-xl
                shadow-xl
                border
                border-gray-200
                z-[9999]
                overflow-hidden
              "
            >

              {/* VIEW PROFILE */}

              <button
                type="button"
                onClick={handleViewProfile}
                className="
                  w-full
                  flex
                  items-center
                  gap-3
                  px-5
                  py-4
                  text-left
                  hover:bg-gray-100
                  text-gray-700
                "
              >
                <FaUser className="text-blue-600" />

                <span>
                  View Profile
                </span>
              </button>

              {/* CHANGE PHOTO */}

              <button
                type="button"
                onClick={handleChangePhoto}
                className="
                  w-full
                  flex
                  items-center
                  gap-3
                  px-5
                  py-4
                  text-left
                  hover:bg-gray-100
                  text-gray-700
                "
              >
                <FaCamera className="text-green-600" />

                <span>
                  Change Photo
                </span>
              </button>

              {/* LOGOUT */}

              <button
                type="button"
                onClick={logout}
                className="
                  w-full
                  flex
                  items-center
                  gap-3
                  px-5
                  py-4
                  text-left
                  hover:bg-red-50
                  text-red-600
                "
              >
                <FaSignOutAlt />

                <span>
                  Logout
                </span>
              </button>
            </div>
          )}
        </div>

        {/* =====================================
            LOGOUT BUTTON
        ===================================== */}

        <button
          type="button"
          onClick={logout}
          className="
            hidden
            sm:flex
            items-center
            justify-center
            gap-2
            bg-red-500
            hover:bg-red-600
            text-white
            px-3
            lg:px-5
            py-2
            rounded-xl
            transition
            text-sm
            lg:text-base
            flex-shrink-0
            whitespace-nowrap
          "
        >
          <FaSignOutAlt />

          <span className="hidden md:inline">
            Logout
          </span>
        </button>

      </div>

      {/* =====================================
          HIDDEN FILE INPUT
      ===================================== */}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

    </header>
  );
}