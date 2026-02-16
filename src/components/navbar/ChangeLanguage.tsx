"use client";

import { useRouter, usePathname } from "next/navigation";

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const ChangeLanguage = (lang: string) => {
    router.push(`/${lang}${pathname}`);
  };

  return (
    <select onChange={(e) => ChangeLanguage(e.target.value)}>
      <option value="en">English</option>
      <option value="ar">Arabic</option>
      <option value="fr">French</option>
      <option value="de">German</option>
      <option value="es">Spanish</option>
    </select>
  );
}
