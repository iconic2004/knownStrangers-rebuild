import { Inter } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Known Strangers",
  description: "Known Strangers, a premium streetwear brand in India. Shop the latest unisex styles from this premium Indian streetwear brand for a bold, trend-setting look.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-[calc(100vh-72px)] flex flex-col">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
