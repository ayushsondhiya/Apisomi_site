import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "APISOMI | Creative Systems, Hero Visuals, Immersive XR & AI",
  description:
    "Apisomi is your creative laboratory. We craft key hero visuals, AI automation systems, brand experiences, and content solutions for global brands.",
  openGraph: {
    title: "APISOMI | Creative Laboratory",
    description: "Creative built with craft for brands that care how they are perceived.",
    url: "https://apisomi.com",
    siteName: "Apisomi",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-gray-100 font-sans selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
