import Image from "next/image";
import LinkButton from "../buttons/LinkButton";

const LandingNavbar = () => {
    return (
        <header className="max_screen_width py-3.5">
            <nav className="max_width flex items-center justify-between">
                <div className="relative w-50 aspect-[4/1.45]">
                    <Image src="/logo.png" alt="logo" fill className="object-contain" />
                </div>
                <LinkButton
                    href="/"
                    label="Book Now"
                    className="bg-white text-primary rounded-full"
                />
            </nav>
        </header>
    );
}

export default LandingNavbar;