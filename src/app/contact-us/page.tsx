import TextBanner from "@/components/Banner/TextBanner";
import BookingForm from "@/components/forms/BookingForm";
import { Container } from "@/components/sectionComponants";
import { contact } from "@/utils/constent";
import { FillLocationIcon } from "@/utils/icons";
import { Metadata } from "next";
import Link from "next/link";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";


export const metadata: Metadata = {
  title: "Contact NAAD Wellness | Retreat Near Delhi India",
  description: "Get in touch for bookings, personalised programs and wellness retreat enquiries in Sonipat near Delhi.",
  alternates: {
    canonical: "https://naadwellness.com/contact-us/",
  },
  openGraph: {
    title: "Contact NAAD Wellness | Retreat Near Delhi India",
    description: "Get in touch for bookings, personalised programs and wellness retreat enquiries in Sonipat near Delhi.",
    url: "https://naadwellness.com/contact-us/",
    siteName: "Naad Wellness",

    images: [
      {
        url: "https://naadwellness.com/contact-us/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      },
    ],
  },
};

const ContactUsPageData = [
  ...contact.phone.map((phone) => ({
    title: "Contact number",
    href: `tel:${phone}`,
    label: phone,
    icon: <FiPhone />,
  })),
  {
    title: "Email",
    href: `mailto:${contact.email}`,
    label: contact.email,
    icon: <FiMail />,
  },
  {
    title: "Address",
    href: contact.addressLink,
    label: contact.address,
    icon: <FiMapPin />,
  },
];

export default function ContactUsPage() {
  return (
    <main className="">
      <TextBanner title="Contact Us" />

      <section className="relative py-16 overflow-hidden">
        {/* Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <div className="w-150 h-[600px] rounded-full border-[60px] border-primary" />
        </div>

        <Container className="relative grid md:grid-cols-2 gap-10">
          {/* LEFT SIDE - Contact Info */}
          <div className="bg-white/30 md:p-8 max-md:px-4 h-fit max-md:py-6 rounded-xl border border-gray-200 space-y-6 max-md:order-2">
            {ContactUsPageData.map((item, index) => (
              <div className="flex gap-4 items-start" key={index}>
                <div className="p-3 rounded-full bg-[#f3ebe7] text-primary">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    {item.title}
                  </p>
                  <Link href={item.href} className="text-dark font-medium">
                    {item.label}
                  </Link>
                  {index === ContactUsPageData.length - 1 && (
                    <Link
                      href={contact.addressLink}
                      className="flex items-center mt-2 gap-2 text-primary text-base underline"
                    >
                      <FillLocationIcon color="#7B584F" /> Show on Maps
                    </Link>
                  )}
                </div>
              </div>
            ))}

            {/* Address */}
          </div>

          {/* RIGHT SIDE - Booking Form */}
          <BookingForm />
        </Container>
      </section>
    </main>
  );
}
