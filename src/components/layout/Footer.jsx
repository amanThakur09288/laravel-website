import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getServices } from "../../api/serviceApi";
import { mergeServices } from "../../utils/serviceRoutes";

// Same URL the header uses for "Learning Academy"
const companyUrl =
  import.meta.env.VITE_COMPANY_LEARNING_WEBSITE_URL ||
  "https://learningacademy.networx256.com/";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
    <path
      fill="currentColor"
      d="M14 8h3V4.2c-.5-.1-2-.2-3.5-.2C10 4 8 6 8 9.6V12H5v4h3v8h4v-8h3.3l.7-4H12V10c0-1.2.3-2 2-2Z"
    />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
    <path
      fill="currentColor"
      d="M21 7.1c-.6.3-1.2.5-1.9.6.7-.4 1.2-1 1.5-1.8-.7.4-1.4.7-2.2.8A3.4 3.4 0 0 0 12.5 9c0 .3 0 .5.1.8A9.6 9.6 0 0 1 5.6 6.3a3.4 3.4 0 0 0 1.1 4.5c-.5 0-1-.2-1.5-.4 0 1.6 1.1 3 2.7 3.3-.5.1-1 .1-1.5.1.4 1.3 1.7 2.3 3.2 2.3A6.8 6.8 0 0 1 5 17.5 9.6 9.6 0 0 0 10.2 19c6.2 0 9.6-5.2 9.6-9.6v-.4c.7-.5 1.2-1.1 1.7-1.9Z"
    />
  </svg>
);

const SkypeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
    <path
      fill="currentColor"
      d="M20.1 13.3c.1-.4.1-.8.1-1.3a8.2 8.2 0 0 0-8.2-8.2c-.4 0-.9 0-1.3.1A5.4 5.4 0 0 0 4.1 9.2c0 .4 0 .9.1 1.3A8.2 8.2 0 0 0 12.4 19c.4 0 .9 0 1.3-.1a5.4 5.4 0 0 0 6.4-5.6Zm-8.3 2.4c-2.6 0-4.4-1.2-4.4-3 0-.8.5-1.3 1.3-1.3.7 0 1 .4 1.3 1.1.2.5.6.9 1.7 1 1.2.1 1.8-.3 1.8-1 0-.5-.3-.8-1.3-1.1l-1.1-.3c-1.6-.5-3.1-1.1-3.1-2.8 0-1.7 1.6-2.8 3.9-2.8 2.5 0 4.1 1.1 4.1 2.8 0 .8-.5 1.3-1.2 1.3-.8 0-1.1-.4-1.3-1-.2-.5-.6-.8-1.5-.8-1 0-1.5.3-1.5.9 0 .5.4.8 1.3 1l1.2.3c1.8.5 3.2 1.2 3.2 2.9 0 1.8-1.7 2.9-4.4 2.9Z"
    />
  </svg>
);

// Replace "#" with your real profile links
const socials = [
  {
    title: "Facebook",
    href: "https://www.facebook.com/networx256/",
    hover: "hover:bg-[#1964DA]",
    Icon: FacebookIcon,
  },
  {
    title: "Twitter",
    href: "#",
    hover: "hover:bg-[#3ABDD1]",
    Icon: TwitterIcon,
  },
  { title: "Skype", href: "#", hover: "hover:bg-[#00AAF1]", Icon: SkypeIcon },
];

const headingClass =
  "m-0 text-sm font-semibold uppercase tracking-wide text-white";
const linkClass = "text-sm text-[#C6C6C6] transition hover:text-white";

const Footer = () => {
  const [services, setServices] = useState([]);

  // Load the same services list the header uses
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await getServices();
        setServices(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error("Failed to fetch services:", error);
      }
    };

    fetchServices();
  }, []);

  const allServices = mergeServices(services);

  return (
    <footer className="bg-[#292F38] text-white">
      {/* Main footer */}
      <div className="mx-auto grid w-full max-w-[1170px] grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-0">
        {/* Brand */}
        <div>
          <Link to="/" className="inline-block">
            <img
              src="/images/newntlogo.png"
              alt="Networx Technologies"
              className="h-auto max-h-[50px] w-auto"
            />
          </Link>
          <p className="mt-4 text-sm leading-6 text-[#C6C6C6]">
            Reliable Cloud, Infrastructure and Security services for businesses
            around the world.
          </p>
        </div>

        {/* Quick links (same as header) */}
        <div>
          <h4 className={headingClass}>Quick Links</h4>
          <div className="mt-2 h-0.5 w-10 bg-[#727CB6]" />
          <ul className="mt-4 space-y-2 p-0">
            <li className="list-none">
              <Link to="/" className={linkClass}>
                Home
              </Link>
            </li>
            <li className="list-none">
              {/* External website, so a normal <a> is needed here */}
              <a
                href={companyUrl}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Learning Academy
              </a>
            </li>
            <li className="list-none">
              <Link to="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services (same list as the header dropdown) */}
        <div>
          <h4 className={headingClass}>Our Services</h4>
          <div className="mt-2 h-0.5 w-10 bg-[#727CB6]" />
          <ul className="mt-4 space-y-2 p-0">
            {allServices.map((service) => (
              <li key={service.id} className="list-none">
                <Link to={`/services/${service.slug}`} className={linkClass}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Get in touch */}
        <div>
          <h4 className={headingClass}>Get in Touch</h4>
          <div className="mt-2 h-0.5 w-10 bg-[#727CB6]" />
          <p className="mt-4 text-sm leading-6 text-[#C6C6C6]">
            Have a project in mind? Let's talk.
          </p>
          <Link
            to="/contact"
            className="mt-3 inline-block rounded-[4px] bg-[#727CB6] px-4 py-2 text-xs font-semibold uppercase text-white transition hover:bg-[#505B95]"
          >
            Contact Us
          </Link>

          <div className="mt-4 flex items-center">
            {socials.map(({ title, href, hover, Icon }) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="noreferrer"
                title={title}
                aria-label={title}
                className={`mr-1 flex h-10 w-[35px] items-center justify-center rounded-[5px] text-[#999] transition hover:text-white ${hover}`}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-4 py-4 sm:px-6 lg:px-0">
        <div className="mx-auto w-full max-w-[1170px] text-center">
          <p className="m-0 text-[12px] leading-6 text-[#AAAAAA]">
            © {new Date().getFullYear()} Networx Technologies. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
