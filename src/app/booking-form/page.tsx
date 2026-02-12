import BookingForm from "@/components/forms/BookingForm";
import { Container, Section } from "@/components/sectionComponants";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <Section className="relative bg-orange-50">
      <Container className="relative">
        <div className="max-w-xl mx-auto">
          <BookingForm />
        </div>

        <div className="absolute left-1/2 -translate-1/2 top-1/2 max-w-[400px] w-full h-full">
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
