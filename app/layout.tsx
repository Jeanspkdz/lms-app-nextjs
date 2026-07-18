import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConfettiProvider } from "@/providers/confetti-provider";
import { ToasterProvider } from "@/providers/toaster-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LMS - APP",
  description: "Experience seamless online learning with our LMS-APP, designed to enhance educational engagement and streamline course management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider afterSignOutUrl="/">
      <html lang="en">
        <body className={`${inter.className} overflow-x-hidden`}>
          {children}
          <ConfettiProvider/>
          <ToasterProvider/>
        </body>
      </html>
    </ClerkProvider>
  );
}
