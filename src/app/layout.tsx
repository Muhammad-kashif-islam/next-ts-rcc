import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Nabar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "RCC",
  description: "cooling center",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        
      >
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
