import EditProfileForm from "@/components/editprofile/EditProfileForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Edit Profile | Known Strangers",
};

export default function EditProfilePage() {
  return (
    <main className="min-h-screen bg-[#ECECE8]">

      <section className="mx-auto w-full max-w-[720px] px-5 py-10">

        {/* Back Button */}

        <Link
          href="/account"
          className="
            inline-flex
            items-center
            gap-2

            text-[13px]
            font-medium

            text-black/70

            transition-opacity
            duration-300

            hover:opacity-60
          "
        >
          <ArrowLeft size={18} />

          Back
        </Link>

        {/* Header */}

        <div className="mt-6">

          <h1
            className="
              text-[30px]
              font-semibold
              tracking-tight
            "
          >
            Edit Profile
          </h1>

          <p
            className="
              mt-2

              text-[13px]

              text-black/55
            "
          >
            Update your personal information and choose your avatar.
          </p>

        </div>

        {/* Form */}

        <div className="mt-10">

          <EditProfileForm />

        </div>

      </section>

    </main>
  );
}