
import { Geist, Geist_Mono } from "next/font/google";
 import "../globals.css";
import Admin_Navbar from "@/components/admin-components/admin_navbar/Admin_Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Admin-panel",
  description: "Lokman Hakim Admin dashboard",
};

export default function RootLayout({ children }) {
  return (
  
      <div  className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Admin_Navbar/>
        <main className="mt-12 lg:mt-0">{children}</main>
      </div>
  );
}
