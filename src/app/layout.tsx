import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "VittaFarma — Sistema de Gestão Farmacêutica",
  description: "Plataforma de operação farmacêutica. PDV, estoque, lotes, validades e gestão completa.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex">
        <Sidebar />
        <main className="flex-1 lg:ml-[60px] min-h-screen flex flex-col pb-16 lg:pb-0">
          {children}
        </main>
      </body>
    </html>
  );
}
