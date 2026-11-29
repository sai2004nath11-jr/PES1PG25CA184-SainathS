import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sainath S | Portfolio",
  description: "Personal portfolio website of Sainath S built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <footer className="footer">© 2026 Sainath S · Built with Next.js</footer>
      </body>
    </html>
  );
}
