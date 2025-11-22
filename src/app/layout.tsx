import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Primary Font - Inter
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Filer | Instant AI Meeting Dossiers",
  description: "Prepare for any meeting in 30 seconds with IBM watsonx powered dossiers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col bg-primary-cream text-primary-navy`}>
        {/* Navigation Component will be injected here */}
        <main className="flex-grow">
          {children}
        </main>
        {/* Footer Component will be injected here */}
      </body>
    </html>
  );
}
