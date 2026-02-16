import Footer from "@/components/footer/Footer";
import MarginTop from "@/components/MarginTop";
import NavBar from "@/components/navbar/NavBar";
import PillarPopup from "@/components/popUps/PillarPopup";
import PopUpForm from "@/components/popUps/PopUpForm";
import { WebProvider } from "@/context-api/WebContext";
import type { Metadata } from "next";
import { Cormorant, Cormorant_Infant, Montserrat } from "next/font/google";
import "./globals.css";
import "./style.scss";
import ImagePopUp from "@/components/popUps/ImagePopUp";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const cormorantInfant = Cormorant_Infant({
  variable: "--font-cormorantInfant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Naad Wellness | Luxury Ayurveda & Wellness Retreat Near Delhi NCR",
  description:
    "aad Wellness is a luxury wellness retreat near Delhi NCR offering Ayurveda, yoga, meditation and personalised healing programs for mind and body.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${montserrat.variable} ${cormorantInfant.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <WebProvider>
          <NavBar />
          <MarginTop />
          {children}
          <Footer />
          <PillarPopup />
          <PopUpForm />
          <ImagePopUp />
        </WebProvider>
      </body>
    </html>
  );
}
