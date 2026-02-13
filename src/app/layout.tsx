import Footer from "@/components/footer/Footer";
import type { Metadata } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import "./globals.css";
import "./style.scss";
import Script from "next/script";
import Whatsapp from "@/components/ContactButton/WhatsApp";
import { contact } from "@/utils/constent";
import Call from "@/components/ContactButton/Call";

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
        className={`${cormorant.variable} ${montserrat.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        {/* <NavBar /> */}
        {children}
        <Footer />
        <Whatsapp whatsAppNumber={contact.phone[1]} />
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
      </body>
    </html>
  );
}
