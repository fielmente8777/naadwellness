"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Container } from "../sectionComponants";
import LinkButton from "../buttons/LinkButton";
import { CiMenuBurger } from "react-icons/ci";
import MobileNavbar from "./MobileNavbar";
import Link from "next/link";
import { usePathname } from "next/navigation";

const WebSiteNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathName = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-30 transition-all duration-300 py-3 ${
          isScrolled ? "bg-primary shadow-md" : `${pathName === "/" ? "" : "bg-primary"}`
        }`}
      >
        <nav>
          <Container className="flex justify-between items-center">
            <div className="flex items-center gap-10">
              <div
                className="cursor-pointer"
                onClick={() => setIsMenuOpen(true)}
              >
                <CiMenuBurger size={25} color="#fff" />
              </div>

              <Link href="/" className="block">
                <Image
                  src="/logo.png"
                  alt="logo"
                  width={100}
                  height={100}
                  className="object-cover"
                />
              </Link>
            </div>

            <LinkButton
              arrowIcon={false}
              label="Book Now"
              href="/booking-form/"
              className="bg-white rounded-full border-none text-sm py-3 primary-font text-primary italic font-bold"
            />
          </Container>
        </nav>
      </header>

      <MobileNavbar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default WebSiteNavbar;
