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
import Script from "next/script";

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
  title: "naad",
  description: "",
  alternates: {
    canonical: "https://naadwellness.com",
  },
  openGraph: {
    title: "naad",
    description: "",
    url: "https://naadwellness.com",
    siteName: "Naad Wellness",
    locale: "en-US",
    type: "website",
    images: [
      {
        url: "https://naadwellness.com/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      },
    ],
  },
  authors: [{ name: "Naad Wellness", url: "https://naadwellness.com" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* GTranslate configuration - exactly like WordPress */}
        <Script
          id="gtranslate-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.gtranslateSettings = {
                default_language: "en",
                detect_browser_language: true,
                languages: ["ar", "zh-CN", "nl", "en", "fr", "de", "it", "pt", "ru", "es"],
                wrapper_selector: ".gtranslate_wrapper",
                flag_style: "3d",
                float_switcher_open_direction: "top",
                switcher_text_color: "#666",
                switcher_arrow_color: "#666",
                switcher_border_color: "#ccc",
                switcher_background_color: "#fff",
                switcher_background_shadow_color: "#efefef",
                dropdown_text_color: "#666",
                dropdown_hover_color: "#fff",
                dropdown_background_color: "#edf5fa",
                flags_location: "https://cdn.gtranslate.net/flags/svg/"
              }
            `,
          }}
        />
        {/* GTranslate widget script */}
        <Script
          src="https://cdn.gtranslate.net/widgets/latest/float.js"
          strategy="afterInteractive"
        />
      </head>
      <body
        className={`${cormorant.variable} ${montserrat.variable} ${cormorantInfant.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <WebProvider>
          <div className="gtranslate_wrapper" style={{ display: "none" }}></div>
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
