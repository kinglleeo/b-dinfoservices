import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SiteProvider } from "@/components/site-context";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BeD Info Services | Sistemas para Restaurantes, Bares e Boates",
  description:
    "Sistemas de gestão para restaurantes, bares e boates: pedidos por mesa, biometria, SMS e controle em tempo real.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="bg-zinc-50 text-zinc-900 antialiased selection:bg-brand-500 selection:text-white overflow-x-hidden">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
