import Link from "next/link";
import { Container } from "../sectionComponants";
import Image from "next/image";
import { footerData } from "./footerdata";
import LazyLoadedMap from "../map/LazyLoadedMap";
import LinkButton from "../buttons/LinkButton";

const LandingFooter = () => {
  return (
    <footer className="max_screen_width bg-primary">
      <Container>
        <div className="grid md:py-14 py-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          <div className=" flex flex-col gap-6">
            <div
              className={`relative 
                  w-full aspect-4/1 md:aspect-[4/1.9] md:max-w-45`}
            >
              <Image
                src={footerData.logo}
                alt="logo"
                fill
                sizes="100%"
                className="object-contain"
              />
            </div>
            <p className="text-white max-md:text-center">
              {footerData.description}
            </p>
            <LinkButton
              href={footerData.cta.href}
              label={footerData.cta.label}
              target="_blank"
              rel="noopener noreferrer"
              className="md:w-fit w-full flex justify-center text-white uppercase rounded-full max-md:mx-auto"
            />
          </div>

          {footerData.lists.map((list, index) => (
            <div
              className={`${index === 1 ? "lg:w-fit lg:ml-auto" : ""} flex flex-col gap-4 md:gap-6`}
              key={index}
            >
              <div className="md:space-y-4 space-y-2">
                <h2
                  className="md:text-5xl text-white font-eb  text-3xl primary-font"
                  dangerouslySetInnerHTML={{ __html: list.title ?? "" }}
                />

                <div className="w-28 h-0.5 bg-primary" />
              </div>
              <ul className={`flex flex-col md:gap-2 gap-4`}>
                {list.links.map((item, suIndex) => (
                  <li
                    className={`flex gap-2 ${suIndex === 1 ? "flex-wrap" : ""}`}
                    key={suIndex}
                  >
                    <span
                      className={`mt-1 ${
                        index === 1
                          ? "text-white flex items-center justify-center rounded-sm bg-white w-10 aspect-square"
                          : "text-white inline-block"
                      }`}
                    >
                      {item.icon}
                      <span className="sr-only">{item.label}</span>
                    </span>
                    {/* {item.title && (
                      <span
                        className={`${
                          index === 1
                            ? "text-white font-aboreto text-2xl my-auto"
                            : "md:text-lg text-white inline-block"
                        }`}
                      >
                        {item.title}
                      </span>
                    )} */}
                    <Link
                      target="_blank"
                      rel="noopener noreferrer"
                      href={item.href}
                      className="flex gap-2"
                    >
                      <span
                        className={`${
                          index === 1
                            ? "text-white font-mont text-2xl my-auto"
                            : "md:text-lg text-white inline-block"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                    {item.label2 && <span className="text-white -ml-1">,</span>}
                    {item.label2 && item.href2 && (
                      <Link
                        target="_blank"
                        rel="noopener noreferrer"
                        href={item.href2}
                        className="flex gap-2 max-md:ml-0"
                      >
                        <span
                          className={`${
                            index === 1
                              ? "text-white font-aboreto text-2xl my-auto"
                              : "md:text-lg text-white"
                          }`}
                        >
                          {item.label2}
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="w-full md:rounded-3xl rounded-xl overflow-hidden max-md:aspect-4/3">
            <LazyLoadedMap src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.7984438035096!2d77.1217087!3d28.9099391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390dac15b171de69%3A0xd2104059b356617d!2sNaad%20Wellness!5e1!3m2!1sen!2sin!4v1776876015120!5m2!1sen!2sin" />
        </div>
        </div>
      </Container>
      <div className="bg-white h-0.5 w-full max_width" />
      <Container className="py-4 flex max-md:flex-col items-center gap-3.5 justify-between">
        <div className="md:flex max-md:space-x-2 text-center flex-wrap items-center justify-center gap-2 text-white md:text-lg">
          {" "}
          <span className="text-white">
            © {new Date().getFullYear()} Naad Wellness
          </span>
          <span className="md:block hidden">|</span>
          <span className="text-white">All Rights Reserved</span>
          {/* <span className="md:block hidden">|</span> */}
        </div>
        <p className="text-white!">
          Crafted with care by{" "}
          <Link
            href="https://www.fielmente.com/"
            className="font-bold"
            target="_blank"
          >
            Fielmente
          </Link>
        </p>
      </Container>
    </footer>
  );
};

export default LandingFooter;
