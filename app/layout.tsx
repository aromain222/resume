import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { ResumeProvider } from "@/components/ResumeContext";
import ResumeModal from "@/components/ResumeModal";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://averyromain.com"),
  title: "Avery Romain",
  description:
    "Avery Romain, Amherst ’27: AI solutions at Murj, AI tools for finance and college football, and a defensive lineman. Open to 2027 solutions and deployment strategist roles.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Avery Romain",
    description:
      "Amherst ’27. AI tools for finance and football. Open to 2027 solutions roles.",
    url: "https://averyromain.com",
    siteName: "Avery Romain",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avery Romain",
    description:
      "Amherst ’27. AI tools for finance and football. Open to 2027 solutions roles.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full">
        <ResumeProvider>
          {children}
          <ResumeModal />
        </ResumeProvider>
      </body>
    </html>
  );
}
