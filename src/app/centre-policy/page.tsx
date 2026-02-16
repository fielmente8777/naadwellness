import TextBanner from "@/components/Banner/TextBanner";
import { policyPageData } from "./policyPageData";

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
