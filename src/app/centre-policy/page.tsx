import TextBanner from "@/components/Banner/TextBanner";
import { policyPageData } from "./policyPageData";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Centre Policy – naad",
  description: "",
  alternates: {
    canonical: "https://naadwellness.com/centre-policy/",
  },
  openGraph: {
    title: "Centre Policy – naad",
    description: "",
    url: "https://naadwellness.com/centre-policy/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/centre-policy/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};
export default function TermsOfStayPage() {
  return (
    <main>
      <TextBanner title={policyPageData.title} />
      <div
        className="max_width py-12 space-y-6 blog-data"
        dangerouslySetInnerHTML={{ __html: policyPageData.description }}
      />
    </main>
  );
}
