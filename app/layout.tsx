import type { Metadata } from "next";
import "@fontsource/cinzel/latin-400.css";
import "@fontsource/cinzel/latin-600.css";
import "@fontsource/alegreya/latin-400.css";
import "@fontsource/alegreya/latin-400-italic.css";
import "@fontsource/alegreya/latin-500.css";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-500.css";
import "@fontsource/outfit/latin-600.css";
import "./globals.css";
import SiteChrome from "@/components/site-chrome";
export const metadata: Metadata = {
  metadataBase: new URL(
    "https://mira-solenne-fantasy.flashyrhea8.chatgpt.site",
  ),
  title: {
    default: "Mira Solenne — Beyond the known",
    template: "%s | Mira Solenne",
  },
  description:
    "Six stories. An imagined atlas. Find your way into the fantasy worlds of Mira Solenne, an original Chapterform author website concept.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Mira Solenne — Beyond the known",
    description:
      "The world is wider than you know. Step inside six original fantasy stories.",
    images: ["/images/morrowlands-hero.webp"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
