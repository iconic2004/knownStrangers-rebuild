import AccountHeader from "@/components/account/AccountHeader";
import ProfileCard from "@/components/account/ProfileCard";
import AccountMenu from "@/components/account/AccountMenu";

export const metadata = {
  title: "My Account | Known Strangers",
};

export default function AccountPage() {
  return (
    <main className="min-h-screen bg-[#ECECE8]">

      <section className="mx-auto w-full max-w-[720px] px-5 py-10">

        <AccountHeader />

        <ProfileCard />

        <div className="mt-6">
          <AccountMenu />
        </div>

      </section>

    </main>
  );
}