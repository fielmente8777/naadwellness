import { contact } from "@/utils/constent";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";

export const metadata: Metadata = {
  title: "Thank you – naad",
  description:
    "Thank you for reaching out to Naad Wellness. Our wellness team will get in touch with you shortly.",
  alternates: {
    canonical: "https://naadwellness.com/thank-you/",
  },
  openGraph: {
    title: "Thank you – naad",
    description:
      "Thank you for reaching out to Naad Wellness. Our wellness team will get in touch with you shortly.",
    url: "https://naadwellness.com/thank-you/",
    siteName: "Naad Wellness",
    images: [
      {
        url: "https://naadwellness.com/thank-you/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      },
    ],
  },
  robots: {
    index: false,
    follow: false,
  },
};

const nextSteps = [
  {
    step: "01",
    title: "We review your enquiry",
    text: "Our wellness team looks at your goals and preferred dates.",
  },
  {
    step: "02",
    title: "A personal call",
    text: "We reach out at your preferred time to understand your needs.",
  },
  {
    step: "03",
    title: "Your curated retreat",
    text: "We share a programme, stay and package tailored to you.",
  },
];

const CheckIcon = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M5 12.5L10 17.5L19 7"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ThankYouPage = () => {
  const phone = contact.phone[0];

  return (
    <main className="relative min-h-dvh flex flex-col overflow-hidden bg-background2">
      {/* Background image + overlay (same treatment as the site banners) */}
      <div className="absolute inset-0">
        <Image
          src="/bnr.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Header */}
      <header className="relative z-10 max_screen_width py-3.5">
        <nav className="max_width flex items-center justify-between">
          <Link
            href="/"
            className="relative md:w-50 w-44 aspect-[4/1.45]"
            aria-label="Naad Wellness home"
          >
            <Image
              src="/logo.png"
              alt="Naad Wellness"
              fill
              sizes="200px"
              className="object-contain"
            />
          </Link>
          <Link
            href={`tel:${phone}`}
            className="hidden md:flex items-center gap-2 text-white border border-white/60 rounded-full px-5 py-2 text-sm tracking-wide hover:bg-white hover:text-primary transition-all duration-300 ease-in-out"
          >
            <IoCall size={16} />
            {phone}
          </Link>
        </nav>
      </header>

      {/* Card */}
      <section className="relative z-10 flex-1 flex items-center justify-center px-4 py-10 md:py-16">
        <div className="relative w-full max-w-3xl bg-background2/95 backdrop-blur-sm rounded-3xl border border-primary/30 shadow-2xl overflow-hidden">
          {/* Watermark */}
          <div className="pointer-events-none absolute -right-16 -bottom-16 w-72 aspect-square opacity-[0.07]">
            <Image
              src="/watermark.png"
              alt=""
              fill
              sizes="288px"
              className="object-contain"
            />
          </div>

          <div className="relative px-6 py-10 md:px-14 md:py-14 text-center">
            <div className="mx-auto mb-6 w-18 h-18 rounded-full bg-primary text-white flex items-center justify-center ring-8 ring-primary/10">
              <CheckIcon />
            </div>

            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-primary font-medium">
              Thank you for reaching out
            </p>

            <h1 className="mt-3 text-4xl md:text-6xl primary-font text-dark leading-tight">
              Your journey to wellness{" "}
              <span className="secondary-font italic text-primary">
                begins here
              </span>
            </h1>

            <p className="mt-5 max-w-xl mx-auto text-base md:text-lg text-light">
              We have received your enquiry. A member of the Naad Wellness team
              will get in touch with you shortly to help plan your stay.
            </p>

            {/* Next steps */}
            <div className="mt-10 grid md:grid-cols-3 gap-4 text-left">
              {nextSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white/80 border border-[#E0E0E0] p-5"
                >
                  <span className="primary-font text-3xl text-primary">
                    {item.step}
                  </span>
                  <h2 className="mt-1 font-semibold text-dark">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-light">{item.text}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/"
                className="w-full sm:w-fit flex items-center justify-center gap-2 bg-primary text-white uppercase font-semibold tracking-wide rounded-full px-8 py-3 hover:scale-x-105 active:scale-95 hover:shadow-lg transition-all duration-300 ease-in-out"
              >
                Back to Home
              </Link>
              <Link
                href={contact.WhatsappCta}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-fit flex items-center justify-center gap-2 border border-primary text-primary uppercase font-semibold tracking-wide rounded-full px-8 py-3 hover:bg-primary hover:text-white active:scale-95 transition-all duration-300 ease-in-out"
              >
                <FaWhatsapp size={20} />
                Chat on WhatsApp
              </Link>
            </div>

            {/* Contact strip */}
            <div className="mt-10 pt-6 border-t border-primary/20 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-8 text-sm text-dark">
              <span className="text-light">Need help sooner?</span>
              <Link
                href={`tel:${phone}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <IoCall size={16} className="text-primary" />
                {phone}
              </Link>
              <Link
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <MdOutlineMail size={18} className="text-primary" />
                {contact.email}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 py-4 text-center text-white/80 text-sm">
        © {new Date().getFullYear()} Naad Wellness · All Rights Reserved
      </footer>
    </main>
  );
};

export default ThankYouPage;
