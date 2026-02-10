import { usePathname } from "next/navigation";
import LandingNavbar from "./LandingNavbar";
import WebSiteNavbar from "./WebSiteNavbar";

const NavBar = () => {
  const pathName = usePathname();
  switch (pathName) {
    case "/thank-you/":
      return null;
    case "/landing-page/":
      return <LandingNavbar />;
    default:
      return <WebSiteNavbar />;
  }
}

export default NavBar;