import Footer from "@/components/footer/Footer";
import type { Metadata } from "next";
import { Cormorant, Montserrat, Cormorant_Infant } from "next/font/google";
import "./globals.css";
import "./style.scss";
import NavBar from "@/components/navbar/NavBar";
import { WebProvider } from "@/context-api/WebContext";
import PillarPopup from "@/components/popUps/PillarPopup";
import PopUpForm from "@/components/popUps/PopUpForm";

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
          <div className="mt-16" />
          {children}
          <Footer />
          <PillarPopup />
          <PopUpForm />
        </WebProvider>
      </body>
    </html>
  );
}
