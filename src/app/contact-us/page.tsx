import BookingForm from "@/components/forms/BookingForm";
import { Container } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import { Metadata } from "next";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";


export const metadata: Metadata = {
  title: "Contact Us – naad",
  description: "",
  alternates: {
    canonical: "https://naadwellness.com/contact-us/",
  },
  openGraph: {
    title: "Contact Us – naad",
    description: "",
    url: "https://naadwellness.com/contact-us/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/contact-us/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};

export default function ContactUsPage() {
  return (
    <main className="bg-background">
      <SectionHeading title="Contact Us" textCenter wrapperClassName="py-6" />

      <section className="relative py-16 bg-background2 overflow-hidden">
        {/* Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <div className="w-150 h-[600px] rounded-full border-[60px] border-primary" />
        </div>

        <Container className="relative grid md:grid-cols-2 gap-10">
          {/* LEFT SIDE - Contact Info */}
          <div className="bg-white/30 md:p-8 max-md:px-4 h-fit max-md:py-6 rounded-xl border border-gray-200 space-y-6 max-md:order-2">
            {/* Phone */}
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-full bg-[#f3ebe7]">
                <FiPhone className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact number</p>
                <p className="font-medium">+91-124-6030400</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-full bg-[#f3ebe7]">
                <FiPhone className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact number</p>
                <p className="font-medium">+91-8222959646</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-full bg-[#f3ebe7]">
                <FiMail className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">namaste@naadwellness.com</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-4 items-start">
              <div className="p-3 rounded-full bg-[#f3ebe7]">
                <FiMapPin className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-medium leading-relaxed">
                  Naad Marg, Ansal Sushant City, Sector 62, Kundli, Delhi NCR
                  131028, India
                </p>
                <button className="mt-3 text-primary text-sm underline">
                  Show on Maps
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Booking Form */}
          <BookingForm />
        </Container>
      </section>
    </main>
  );
}
