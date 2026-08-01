import type { Metadata } from "next";
import { Dancing_Script, Poppins } from "next/font/google";
import "./globals.css";
import { GlobalMusicPlayer } from "@/components/ui/GlobalMusicPlayer";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "National Girlfriend Day | A Celebration of Love",
  description:
    "An elegant, luxurious, and romantic digital experience crafted for National Girlfriend Day.",
  keywords: ["National Girlfriend Day", "Love", "Romantic Website", "Next.js"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dancingScript.variable} ${poppins.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-secondary selection:text-romantic-text">
        {/* Global music player — mounted ONCE, survives all page navigations */}
        <GlobalMusicPlayer />
        {children}
      </body>
    </html>
  );
}
