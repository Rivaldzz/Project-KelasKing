import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import styles from './barang/barang.module.css'
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className={styles.header}>
        <Image src={"/images/UT.png"} alt="logo ut" width={60} height={86} priority/>
        {/* Masukkan Teks */}
        </header>
        <main>{children}</main>
        {/* toaster */}
        <Toaster position="top-center" style={{backgroundColor: '#333333', color:'#fffff' }}/>
        <footer className={styles.footer}>
        Copyringht &copy; 2077 Windows Pause Update
        </footer>
      </body>
      
    </html>
  );
}
