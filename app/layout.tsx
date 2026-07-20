import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConfettiProvider } from "@/providers/confetti-provider";
import { ToasterProvider } from "@/providers/toaster-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Learnova",
  description:
    "Aprende en línea, descubre nuevos cursos y gestiona fácilmente tu progreso.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider afterSignOutUrl="/">
      <html lang="es">
        <body className={`${inter.className} overflow-x-hidden`}>
          {children}
          <ConfettiProvider />
          <ToasterProvider />
        </body>
      </html>
    </ClerkProvider>
  );
}
