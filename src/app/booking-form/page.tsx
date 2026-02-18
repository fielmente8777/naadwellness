import BookingForm from "@/components/forms/BookingForm";
import { Container, Section } from "@/components/sectionComponants";
import { Metadata } from "next";
import Image from "next/image";


export const metadata: Metadata = {
  title: "Booking Form – naad",
  description: "",
  alternates: {
    canonical: "https://naadwellness.com/booking-form/",
  },
  openGraph: {
    title: "Booking Form – naad",
    description: "",
    url: "https://naadwellness.com/booking-form/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/booking-form/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};


const page = () => {
  return (
    <Section className="relative background">
      <Container className="relative">
        <div className="max-w-3xl mx-auto">
          <BookingForm />
        </div>

        <div className="absolute left-1/2 -translate-1/2 top-1/2 max-w-100 w-full h-full z-[-1] opacity-50">
          <div className="relative w-full h-full">
            <Image
              src={"/watermark.png"}
              alt="watermark"
              fill
              className="object-conver"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default page;
