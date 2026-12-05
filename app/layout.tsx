import type { Metadata } from "next";
import localFont from "next/font/local";
import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const helvetica = localFont({
  src: [
    {
      path: "../public/fonts/HelveticaNowDisplay-Regular.xxKomsIKdj.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/HelveticaNowDisplay-Medium.xxyFGheqmC.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/HelveticaNowDisplay-Bold.xxk3ETk4bz.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-helvetica",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CIMOTEC HYDRO MACHINES PRIVATE LIMITED | Heavy Engineering & Fabrication",
  description:
    "Over two decades of Heavy Engineering & Fabrication experience focused on defense and road construction machinery. If you can draw it, We can make it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${helvetica.variable} ${poppins.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F8F9FA] font-sans text-[#0F172A] antialiased selection:bg-[#2D4282] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}