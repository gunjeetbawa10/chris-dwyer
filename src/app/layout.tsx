import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chris Dwyer | London Actor Headshots & Editorial Portraiture",
  description:
    "London portrait and actor headshot photographer (@chrisdwyerphoto_, 18K+ followers). Dramatic studio lighting and casting-ready portraiture.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;1,400&family=Space+Grotesk:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#D6A85E] selection:text-[#090909]">{children}</body>
    </html>
  );
}
