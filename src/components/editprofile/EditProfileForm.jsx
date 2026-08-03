"use client";

import { useState } from "react";

import InputField from "./InputField";
import GenderSelector from "./GenderSelector";
import AvatarPicker from "./AvatarPicker";
import ProfileAvatar from "./ProfileAvatar";

export default function EditProfileForm() {


  const [form, setForm] = useState({
    name: "Sahil Chavan",
    email: "sahil@example.com",
    phone: "+91 9876543210",
    gender: "male",
    avatar: "/account-pfp/male/male-1.svg",
    dob: "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleGenderChange = (gender) => {
    const defaults = {
      male: "/account-pfp/male/male-1.png",
      female: "/account-pfp/female/female-1.png",
      other: "/account-pfp/other/default-1.png",
    };

    setForm((prev) => ({
      ...prev,
      gender,
      avatar: defaults[gender],
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  localStorage.setItem(
    "ks_profile",
    JSON.stringify(form)
  );

  showNotification({
    type: "success",
    duration: 2500,
    title: "Profile Updated",
    message: "Your changes have been saved successfully.",
  });
};

  

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Avatar */}

      <ProfileAvatar
        avatar={form.avatar}
      />

      {/* Full Name */}

      <InputField
        label="Full Name"
        placeholder="Enter your full name"
        value={form.name}
        onChange={(e) =>
          handleChange("name", e.target.value)
        }
      />

      {/* Email */}

      <InputField
        type="email"
        label="Email Address"
        placeholder="Enter your email"
        value={form.email}
        onChange={(e) =>
          handleChange("email", e.target.value)
        }
      />

      {/* Phone */}

      <InputField
        type="tel"
        label="Phone Number"
        placeholder="+91"
        value={form.phone}
        onChange={(e) =>
          handleChange("phone", e.target.value)
        }
      />

      {/* Gender */}

      <GenderSelector
        value={form.gender}
        onChange={handleGenderChange}
      />

      {/* Avatar Picker */}

      <AvatarPicker
        gender={form.gender}
        selectedAvatar={form.avatar}
        onSelect={(avatar) =>
          handleChange("avatar", avatar)
        }
      />

      {/* DOB */}

      <InputField
        type="date"
        label="Date of Birth"
        value={form.dob}
        onChange={(e) =>
          handleChange("dob", e.target.value)
        }
      />

      {/* Save Button */}

      <button
        type="submit"
        className="
          w-full
          h-12
          rounded-full
          bg-black
          text-white
          text-[14px]
          font-medium
          tracking-tight
          transition-all
          duration-300
          hover:scale-[0.99]
          active:scale-95
        "
      >
        Save Changes
      </button>
    </form>
  );
}