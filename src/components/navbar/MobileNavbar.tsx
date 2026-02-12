"use client";

import Link from "next/link";
import { IoClose } from "react-icons/io5";
import { useEffect } from "react";
import Image from "next/image";

interface MobileNavbarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/experiences-at-naad/" },
  { label: "Therapies", href: "/therapies/" },
  { label: "Living", href: "/rooms/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Offers", href: "/offers/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Dining & Cuisine", href: "/dining-cuisine/" },
  { label: "Contact Us", href: "/contact-us/" },
  { label: "Media Coverage", href: "/media-coverage/" },
  { label: "Blog", href: "/blog/" },
  { label: "Terms of Stay", href: "/centre-policy/" },
];

const MobileNavbar = ({ isOpen, onClose }: MobileNavbarProps) => {
  // 🔒 Lock body scroll when sidebar open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-80 bg-[#8B6B5C] z-50 p-8 flex flex-col
        transform transition-transform duration-300 ease-in-out overflow-y-auto 
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          {/* <span className="text-white text-xl font-semibold">NAAD</span> */}
          <div className="relative w-30 aspect-[4/1.45]">
            <Image src="/logo.png" alt="logo" fill className="object-contain" />
          </div>

          <IoClose
            size={28}
            className="text-white cursor-pointer"
            onClick={onClose}
          />
        </div>

        {/* Links */}
        <div className="flex flex-col gap-5 text-white text-base">
          {navLinks.map((link, index) => (
            <Link key={index} href={link.href} onClick={onClose}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto text-white text-sm opacity-80">
          ©2025 Naad Wellness
        </div>
      </aside>
    </>
  );
};

export default MobileNavbar;
