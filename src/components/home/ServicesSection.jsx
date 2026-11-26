// const services = [
//   {
//     title: "WEB DEVELOPMENT",
//     description:
//       "Our development team ensures your website is lightweight, easily expandable, search engine friendly.",
//     icon: "globe",
//   },
//   {
//     title: "ANDROID",
//     description:
//       "Our android team is dedicated to providing quality custom applications that are cost-effective and useful.",
//     icon: "android",
//   },
//   {
//     title: "WEBSITE DESIGNING",
//     description:
//       "Your Website is the centerpiece of your marketing efforts, and should speak to your ideal customer & generate new leads",
//     icon: "desktop",
//   },
// ];

// const ServiceIcon = ({ type }) => {
//   if (type === "globe") {
//     return (
//       <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
//         <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
//         <path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
//       </svg>
//     );
//   }

//   if (type === "android") {
//     return (
//       <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
//         <path d="M7 9h10v8a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2V9Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
//         <path d="M9 7 7.5 4.8M15 7l1.5-2.2M5 10v5M19 10v5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
//         <circle cx="9.5" cy="12" r=".8" fill="currentColor" />
//         <circle cx="14.5" cy="12" r=".8" fill="currentColor" />
//       </svg>
//     );
//   }

//   return (
//     <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
//       <rect x="3" y="4" width="18" height="13" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
//       <path d="M8 21h8M12 17v4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
//     </svg>
//   );
// };

// const ServicesSection = () => {
//   return (
//     <section id="services" className="bg-white px-4 pb-10 sm:px-6 lg:px-0">
//       <div className="mx-auto w-full max-w-[1170px]">
//         <div className="grid grid-cols-1 gap-8 py-4 sm:grid-cols-3 sm:gap-5">
//           {services.map((service) => (
//             <article key={service.title} className="text-center">
//               <div className="mx-auto flex h-[90px] w-[90px] items-center justify-center rounded-full border-2 border-[#727CB6] text-[#727CB6] transition duration-300 hover:bg-[#727CB6] hover:text-white">
//                 <ServiceIcon type={service.icon} />
//               </div>

//               <div className="mt-5">
//                 <h3 className="m-0 text-[18px] font-semibold uppercase text-[#333]">
//                   {service.title}
//                 </h3>

//                 <p className="mx-auto mt-5 max-w-[330px] text-sm leading-6 text-[#777]">
//                   {service.description}
//                 </p>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;

// import { Link } from "react-router-dom";

// const services = [
//   {
//     title: "CLOUD COMPUTING",
//     description:
//       "Learn and work with AWS, Azure and Google Cloud. Build, deploy and scale apps with confidence.",
//     icon: "cloud",
//     to: "/courses",
//   },
//   {
//     title: "INFRASTRUCTURE",
//     description:
//       "Networking, Linux, Docker, Kubernetes and automation. Understand how real systems run and stay reliable.",
//     icon: "server",
//     to: "/courses",
//   },
//   {
//     title: "SECURITY",
//     description:
//       "Protect networks, cloud workloads and data. Learn threat detection, access control and best practices.",
//     icon: "shield",
//     to: "/courses",
//   },
//   {
//     title: "LEARNING & TRAINING",
//     description:
//       "Guided learning paths, hands-on labs and certification prep to help you grow your IT career.",
//     icon: "learn",
//     to: "/upcoming-batches",
//   },
// ];

// const ServiceIcon = ({ type }) => {
//   const common = {
//     viewBox: "0 0 24 24",
//     className: "h-9 w-9",
//     fill: "none",
//     stroke: "currentColor",
//     strokeWidth: 1.7,
//     strokeLinecap: "round",
//     strokeLinejoin: "round",
//     "aria-hidden": true,
//   };

//   if (type === "cloud") {
//     return (
//       <svg {...common}>
//         <path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7Z" />
//       </svg>
//     );
//   }

//   if (type === "server") {
//     return (
//       <svg {...common}>
//         <rect x="3" y="4" width="18" height="6" rx="1.5" />
//         <rect x="3" y="14" width="18" height="6" rx="1.5" />
//         <path d="M7 7h.01M7 17h.01" />
//       </svg>
//     );
//   }

//   if (type === "shield") {
//     return (
//       <svg {...common}>
//         <path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Z" />
//         <path d="m9 12 2 2 4-4" />
//       </svg>
//     );
//   }

//   return (
//     <svg {...common}>
//       <path d="m2 9 10-5 10 5-10 5L2 9Z" />
//       <path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" />
//     </svg>
//   );
// };

// const ServicesSection = () => {
//   return (
//     // Pulled up (-mt) so the cards overlap the bottom of the Intro section
//     <section
//       id="services"
//       className="relative z-10 -mt-20 px-4 pb-12 sm:-mt-24 sm:px-6 lg:px-0"
//     >
//       <div className="mx-auto w-full max-w-[1170px]">
//         {/* Cards */}
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {services.map((service) => (
//             <article
//               key={service.title}
//               className="group flex flex-col items-center rounded-lg border border-[#C6C6C6]/60 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#727CB6] hover:shadow-lg"
//             >
//               <div className="flex h-[90px] w-[90px] items-center justify-center rounded-full border-2 border-[#727CB6] text-[#727CB6] transition duration-300 group-hover:bg-[#727CB6] group-hover:text-white">
//                 <ServiceIcon type={service.icon} />
//               </div>

//               <h3 className="mt-5 text-[17px] font-semibold uppercase text-[#323A45]">
//                 {service.title}
//               </h3>

//               <p className="mt-3 flex-1 text-sm leading-6 text-[#777]">
//                 {service.description}
//               </p>

//               <Link
//                 to={service.to}
//                 className="mt-5 inline-block rounded-[4px] border border-[#727CB6] px-4 py-2 text-xs font-semibold uppercase text-[#727CB6] transition hover:bg-[#727CB6] hover:text-white"
//               >
//                 Learn More
//               </Link>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;

import { Link } from "react-router-dom";

const services = [
  {
    title: "CLOUD SOLUTIONS",
    description:
      "We design, migrate and manage your workloads on AWS, Azure and Google Cloud. Secure, scalable and cost-efficient.",
    icon: "cloud",
    to: "/contact",
  },
  {
    title: "INFRASTRUCTURE",
    description:
      "Network setup, server management, virtualization and automation to keep your systems fast and always available.",
    icon: "server",
    to: "/contact",
  },
  {
    title: "CYBER SECURITY",
    description:
      "Security audits, threat monitoring and data protection to keep your business safe from attacks.",
    icon: "shield",
    to: "/contact",
  },
  {
    title: "MANAGED IT SUPPORT",
    description:
      "24/7 monitoring, maintenance and quick help from our team, so you can focus on your business.",
    icon: "support",
    to: "/contact",
  },
];

const ServiceIcon = ({ type }) => {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-9 w-9",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (type === "cloud") {
    return (
      <svg {...common}>
        <path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7Z" />
      </svg>
    );
  }

  if (type === "server") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path d="M7 7h.01M7 17h.01" />
      </svg>
    );
  }

  if (type === "shield") {
    return (
      <svg {...common}>
        <path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="2.5" y="13" width="4" height="6" rx="1.5" />
      <rect x="17.5" y="13" width="4" height="6" rx="1.5" />
      <path d="M19.5 19c0 1.5-2 2.5-5 2.5" />
    </svg>
  );
};

const ServicesSection = () => {
  return (
    // Pulled up (-mt) so the cards overlap the bottom of the Intro section
    <section
      id="services"
      className="relative z-10 -mt-20 px-4 pb-12 sm:-mt-24 sm:px-6 lg:px-0"
    >
      <div className="mx-auto w-full max-w-[1170px]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col items-center rounded-lg border border-[#C6C6C6]/60 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#727CB6] hover:shadow-lg"
            >
              <div className="flex h-[90px] w-[90px] items-center justify-center rounded-full border-2 border-[#727CB6] text-[#727CB6] transition duration-300 group-hover:bg-[#727CB6] group-hover:text-white">
                <ServiceIcon type={service.icon} />
              </div>

              <h3 className="mt-5 text-[17px] font-semibold uppercase text-[#323A45]">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-6 text-[#777]">
                {service.description}
              </p>

              <Link
                to={service.to}
                className="mt-5 inline-block rounded-[4px] border border-[#727CB6] px-4 py-2 text-xs font-semibold uppercase text-[#727CB6] transition hover:bg-[#727CB6] hover:text-white"
              >
                Get in Touch
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
