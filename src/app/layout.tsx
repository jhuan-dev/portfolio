import type { Metadata } from "next";
import { Geist, Michroma } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const michroma = Michroma({
  variable: "--font-michroma",
  weight: "400",
  subsets: ["latin"],
});

const titulo = "Jhuan Graseli — Desenvolvedor";
const descricao =
  "Portfólio de Jhuan Graseli: projetos web com React, Next.js e Node.js. Chapecó/SC.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  openGraph: {
    title: titulo,
    description: descricao,
    siteName: "Jhuan Graseli",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${michroma.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
