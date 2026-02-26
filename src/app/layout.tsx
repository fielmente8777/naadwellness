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
import Whatsapp from "@/components/ContactButton/WhatsApp";
import { contact } from "@/utils/constent";
import Call from "@/components/ContactButton/Call";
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
        {/* <!-- Google Tag Manager --> */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MS5D3MNV');`,
          }}
        />
        {/* <!-- End Google Tag Manager --> */}
      </head>
      <body
        className={`${cormorant.variable} ${montserrat.variable} ${cormorantInfant.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        
        {/* <!-- Google Tag Manager (noscript) --> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MS5D3MNV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          ></iframe>
        </noscript>
        {/* <!-- End Google Tag Manager (noscript) --> */}

        
        <WebProvider>
          <div className="gtranslate_wrapper" style={{ display: "none" }}></div>
          <NavBar />
          <MarginTop />
          {children}
          <Footer />
          <PillarPopup />
          <PopUpForm />
          <ImagePopUp />
          <Whatsapp whatsAppNumber={contact.phone[2]} />
          <Call callNumber={contact.phone[1]} />
          {/* <!-- Eazbot Script (Next.js) --> */}
          <Script id="chatbot-config" strategy="afterInteractive">
            {`
            window.eazbotConfig = {
              ndid: "9d5cf417-e9d2-409b-bffa-aa5d3eef6e09",
              hid: "23753092",
            };
          `}
          </Script>
          <Script
            src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js"
            strategy="afterInteractive"
          />
        </WebProvider>
      </body>
    </html>
  );
}
