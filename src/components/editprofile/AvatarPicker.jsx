"use client";

import Image from "next/image";

const avatarData = {
  male: [
    "/account-pfp/male/male-1.svg",
    "/account-pfp/male/male-2.svg",
    "/account-pfp/male/male-3.svg",
    "/account-pfp/male/male-4.svg",
  ],

  female: [
    "/account-pfp/female/female-1.svg",
    "/account-pfp/female/female-2.svg",
    "/account-pfp/female/female-3.svg",
    "/account-pfp/female/female-4.svg",
  ],

  other: [
    "/account-pfp/other/default-1.svg",
    "/account-pfp/other/default-2.svg",
  ],
};

export default function AvatarPicker({
  gender,
  selectedAvatar,
  onSelect,
}) {
  const avatars =
    avatarData[gender] || avatarData.other;

  return (
    <div className="space-y-3">

      <label
        className="
          block
          text-[13px]
          font-medium
          tracking-tight
        "
      >
        Choose Avatar
      </label>

      <div
        className="
          grid
          grid-cols-4
          gap-4
        "
      >
        {avatars.map((avatar) => {

          const active =
            selectedAvatar === avatar;

          return (

            <button
              key={avatar}
              type="button"
              onClick={() => onSelect(avatar)}
              className={`
                relative

                aspect-square

                overflow-hidden

                rounded-full

                transition-all
                duration-300

                ${
                  active
                    ? "ring-2 ring-black scale-95"
                    : "hover:scale-95"
                }
              `}
            >

              <Image
                src={avatar}
                alt="Avatar"
                fill
                className="object-cover"
              />

            </button>

          );

        })}
      </div>

    </div>
  );
}