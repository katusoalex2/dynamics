import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luna Dynamics | Engineering Africa's Hardest Challanges.",
  description:
    "Luna Dynamics is an African engineering, manufacturing, and technology company advancing Aerospace, Energy, Manufacturing and Research & Innovation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F8FAFF] text-[#0B1220] font-sans antialiased flex flex-col">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#0B1220",
              color: "#ffffff",
              border: "1px solid #1E3A6E",
              borderRadius: "12px",
              fontFamily: "var(--font-inter)",
              fontSize: "14px",
            },
            success: {
              iconTheme: { primary: "#60A5FA", secondary: "#0B1220" },
            },
            error: {
              iconTheme: { primary: "#F87171", secondary: "#0B1220" },
            },
          }}
        />
      </body>
    </html>
  );
}
