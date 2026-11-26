// import { useEffect, useState } from "react";

// const slides = [
//   {
//     image: "/images/fraction-slider/sl1.jpg",
//     heading: "Delivering Powerful",
//     subLine: "Web Solutions",
//     text: (
//       <>
//         CUSTOM WEBSITE DESIGN AND DEVELOPMENT <br />
//         WEB APPLICATION PROGRAMMING <br />
//         ECOMMERCE SOLUTIONS <br />
//         DATABASE DEVELOPMENT
//       </>
//     ),
//     overlay: "/images/fraction-slider/gadgets/slone.png",
//     type: "web",
//   },
//   {
//     image: "/images/fraction-slider/sl2.jpg",
//     heading: "responsive design",
//     subLine: "High Quality Architectural",
//     overlay: "/images/fraction-slider/web-design3.png",
//     type: "design",
//   },
// ];

// const HeroSlider = () => {
//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const timer = window.setInterval(() => {
//       setActive((current) => (current + 1) % slides.length);
//     }, 5000);

//     return () => window.clearInterval(timer);
//   }, []);

//   return (
//     <section className="w-full overflow-hidden border-b-2 border-[#C6C6C6] bg-[#323A45]">
//       <div className="relative aspect-[16/6] min-h-[190px] w-full sm:min-h-[250px] md:min-h-0 md:aspect-[1920/450]">
//         {slides?.map((slide, index) => (
//           <div
//             key={slide?.image}
//             className={`absolute inset-0 transition-opacity duration-700 ${
//               active === index ? "z-10 opacity-100" : "z-0 opacity-0"
//             }`}
//           >
//             <img
//               src={slide?.image}
//               alt=""
//               className="hero-fade absolute inset-0 h-full w-full object-cover"
//             />

//             {slide?.type === "web" && (
//               <div className="absolute inset-0 mx-auto max-w-[1170px]">
//                 <img
//                   src={slide?.overlay}
//                   alt=""
//                   className="absolute bottom-[-2%] left-[18%] hidden h-auto w-[43%] object-contain sm:block md:left-[23%] md:w-[38%] lg:left-[29%] lg:w-[37%]"
//                 />

//                 {/* <div className="hero-text-up absolute left-[5%] top-[16%] max-w-[92%] sm:left-[50%] sm:top-[18%] sm:max-w-[48%]">
//                   <h2 className="inline-block rounded-[2px] bg-[#727CB6] px-3 py-2 text-lg font-semibold text-white shadow-sm sm:px-4 sm:py-2 sm:text-2xl md:text-[30px] lg:text-[36px]">
//                     {slide?.heading}
//                   </h2>

//                   <div className="mt-2 inline-block rounded-[2px] bg-white px-3 py-2 text-sm font-medium text-[#727CB6] sm:px-4 sm:text-lg md:text-[22px]">
//                     {slide?.subLine}
//                   </div>

//                   <p className="mt-2 hidden bg-white/70 px-2 py-1 text-[9px] font-bold leading-[1.5] tracking-[-0.2px] text-[#5B5B5B] sm:block sm:text-[11px] md:text-[14px] lg:text-[16px]">
//                     {slide?.text}
//                   </p>
//                 </div> */}
//               </div>
//             )}

//             {slide.type === "design" && (
//               <>
//                 <img
//                   src={slide?.overlay}
//                   alt=""
//                   className="absolute bottom-[-7%] right-[-5%] hidden h-auto w-[56%] object-contain sm:block md:right-[3%] md:w-[57%] lg:right-[5%]"
//                 />

//                 {/* <div className="hero-text-up absolute left-[8%] top-[29%] sm:left-[14%] md:left-[19%]">
//                   <h2 className="inline-block rounded-[2px] bg-[#373B3F] px-3 py-2 text-lg font-semibold text-white sm:px-4 sm:py-2 sm:text-2xl md:text-[36px]">
//                     {slide?.heading}
//                   </h2>

//                   <div className="mt-2 rounded-[2px] bg-white px-3 py-2 text-sm font-medium text-[#727CB6] sm:text-lg md:text-[22px]">
//                     {slide?.subLine}
//                   </div>

//                   <a
//                     href="#portfolio"
//                     className="mt-3 inline-block rounded-[4px] bg-[#727CB6] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#505B95] sm:px-5 sm:py-3 sm:text-sm"
//                   >
//                     View Our Portfolio
//                   </a>
//                 </div> */}
//               </>
//             )}
//           </div>
//         ))}

//         <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-2">
//           {slides?.map((slide, index) => (
//             <button
//               key={slide?.image}
//               type="button"
//               aria-label={`Show slide ${index + 1}`}
//               onClick={() => setActive(index)}
//               className={`h-2.5 w-2.5 rounded-full border border-white transition ${
//                 active === index ? "bg-white" : "bg-transparent"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSlider;

// import { useCallback, useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// const icons = {
//   cloud: (
//     <path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7Z" />
//   ),
//   server: (
//     <>
//       <rect x="3" y="4" width="18" height="6" rx="1.5" />
//       <rect x="3" y="14" width="18" height="6" rx="1.5" />
//       <path d="M7 7h.01M7 17h.01" />
//     </>
//   ),
//   shield: (
//     <>
//       <path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Z" />
//       <path d="m9 12 2 2 4-4" />
//     </>
//   ),
//   learn: (
//     <>
//       <path d="m2 9 10-5 10 5-10 5L2 9Z" />
//       <path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" />
//     </>
//   ),
// };

// const Icon = ({ name, className = "h-6 w-6" }) => (
//   <svg
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="1.6"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     className={className}
//     aria-hidden="true"
//   >
//     {icons[name]}
//   </svg>
// );

// // All slides use the site theme: #323A45, #505B95, #727CB6, #C6C6C6
// const slides = [
//   {
//     id: "cloud",
//     icon: "cloud",
//     tag: "Cloud Computing",
//     heading: "Build and Scale in the",
//     highlight: "Cloud",
//     text: "Learn AWS, Azure and Google Cloud with real hands-on labs. Go from the basics to deploying production-ready apps.",
//     points: ["Cloud fundamentals", "Serverless & containers", "Cost optimization"],
//     cta: { label: "Explore Cloud Courses", to: "/courses" },
//     bg: "from-[#323A45] via-[#505B95] to-[#727CB6]",
//     chips: ["AWS", "Azure", "GCP"],
//   },
//   {
//     id: "infra",
//     icon: "server",
//     tag: "Infrastructure",
//     heading: "Master Modern",
//     highlight: "Infrastructure",
//     text: "Networking, Linux, Docker, Kubernetes, Terraform and CI/CD. Learn how real systems are built, automated and kept running.",
//     points: ["Networking & Linux", "Docker & Kubernetes", "Infrastructure as Code"],
//     cta: { label: "Start Learning", to: "/courses" },
//     bg: "from-[#727CB6] via-[#505B95] to-[#323A45]",
//     chips: ["K8s", "Docker", "Terraform"],
//   },
//   {
//     id: "security",
//     icon: "shield",
//     tag: "Cyber Security",
//     heading: "Protect What",
//     highlight: "Matters Most",
//     text: "Understand threats, secure cloud workloads and defend networks. Practice with safe labs and real-world scenarios.",
//     points: ["Ethical hacking basics", "Cloud & network security", "IAM & compliance"],
//     cta: { label: "View Security Courses", to: "/courses" },
//     bg: "from-[#323A45] via-[#3F4770] to-[#505B95]",
//     chips: ["IAM", "SIEM", "Zero Trust"],
//   },
//   {
//     id: "learn",
//     icon: "learn",
//     tag: "Learning Domain",
//     heading: "Learn at Your Own Pace,",
//     highlight: "Get Certified",
//     text: "Structured learning paths, video lessons, quizzes and certification prep to help you move your career forward.",
//     points: ["Guided learning paths", "Practice exams", "Career-ready skills"],
//     cta: { label: "See Upcoming Batches", to: "/upcoming-batches" },
//     bg: "from-[#505B95] via-[#727CB6] to-[#8E97CC]",
//     chips: ["Paths", "Labs", "Exams"],
//   },
// ];

// const stats = [
//   { value: "100+", label: "Hands-on Labs" },
//   { value: "50+", label: "Courses" },
//   { value: "10K+", label: "Learners" },
// ];

// const INTERVAL = 6000;

// const HeroSlider = () => {
//   const [active, setActive] = useState(0);
//   const [paused, setPaused] = useState(false);

//   const next = useCallback(
//     () => setActive((current) => (current + 1) % slides.length),
//     [],
//   );
//   const prev = () =>
//     setActive((current) => (current - 1 + slides.length) % slides.length);

//   useEffect(() => {
//     if (paused) return undefined;
//     const timer = window.setInterval(next, INTERVAL);
//     return () => window.clearInterval(timer);
//   }, [paused, next, active]);

//   return (
//     <section
//       className="relative w-full overflow-hidden border-b-2 border-[#C6C6C6] bg-[#323A45] text-white"
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       onFocus={() => setPaused(true)}
//       onBlur={() => setPaused(false)}
//       aria-roledescription="carousel"
//       aria-label="Featured topics"
//     >
//       <div className="relative min-h-[540px] sm:min-h-[480px] md:min-h-[460px] lg:min-h-[520px]">
//         {slides.map((slide, index) => {
//           const isActive = active === index;
//           return (
//             <div
//               key={slide.id}
//               aria-hidden={!isActive}
//               className={`absolute inset-0 bg-gradient-to-br ${slide.bg} transition-opacity duration-700 ${
//                 isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
//               }`}
//             >
//               {/* Decorative background */}
//               <div
//                 className="absolute inset-0 opacity-20"
//                 style={{
//                   backgroundImage:
//                     "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
//                   backgroundSize: "28px 28px",
//                 }}
//               />
//               <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
//               <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

//               <div className="relative mx-auto grid h-full max-w-[1170px] items-center gap-8 px-5 pb-20 pt-10 sm:px-8 md:grid-cols-2 md:pb-16 md:pt-12">
//                 {/* Text */}
//                 <div
//                   className={`transition-all duration-700 ${
//                     isActive ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
//                   }`}
//                 >
//                   <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur sm:text-sm">
//                     <Icon name={slide.icon} className="h-4 w-4" />
//                     {slide.tag}
//                   </span>

//                   <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
//                     {slide.heading}{" "}
//                     <span className="rounded-[2px] bg-white px-2 text-[#505B95]">
//                       {slide.highlight}
//                     </span>
//                   </h2>

//                   <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
//                     {slide.text}
//                   </p>

//                   <ul className="mt-5 flex flex-wrap gap-2">
//                     {slide.points.map((point) => (
//                       <li
//                         key={point}
//                         className="rounded-full bg-white/15 px-3 py-1 text-xs text-white backdrop-blur sm:text-sm"
//                       >
//                         ✓ {point}
//                       </li>
//                     ))}
//                   </ul>

//                   <div className="mt-7 flex flex-wrap items-center gap-3">
//                     <Link
//                       to={slide.cta.to}
//                       className="rounded-[4px] bg-white px-5 py-3 text-sm font-semibold text-[#505B95] shadow-lg transition hover:bg-[#C6C6C6] sm:text-base"
//                     >
//                       {slide.cta.label}
//                     </Link>
//                     <Link
//                       to="/contact"
//                       className="rounded-[4px] border border-white/70 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#505B95] sm:text-base"
//                     >
//                       Contact Us
//                     </Link>
//                   </div>
//                 </div>

//                 {/* Visual (hidden on phones to keep it clean) */}
//                 <div className="hidden items-center justify-center md:flex">
//                   <div className="relative flex h-64 w-64 items-center justify-center lg:h-80 lg:w-80">
//                     <div className="absolute inset-0 rounded-full border border-white/30" />
//                     <div className="absolute inset-6 rounded-full border border-white/20" />
//                     <div className="absolute inset-12 rounded-full bg-white/15 backdrop-blur" />
//                     <Icon
//                       name={slide.icon}
//                       className="relative h-24 w-24 text-white lg:h-32 lg:w-32"
//                     />
//                     {slide.chips.map((chip, i) => (
//                       <span
//                         key={chip}
//                         className="absolute rounded-md bg-white px-3 py-1 text-xs font-semibold text-[#505B95] shadow"
//                         style={{
//                           top: ["4%", "50%", "88%"][i],
//                           left: ["62%", "-8%", "58%"][i],
//                         }}
//                       >
//                         {chip}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}

//         {/* Arrows */}
//         <button
//           type="button"
//           aria-label="Previous slide"
//           onClick={prev}
//           className="absolute left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#323A45]/60 text-xl transition hover:bg-[#323A45] sm:flex"
//         >
//           ‹
//         </button>
//         <button
//           type="button"
//           aria-label="Next slide"
//           onClick={next}
//           className="absolute right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#323A45]/60 text-xl transition hover:bg-[#323A45] sm:flex"
//         >
//           ›
//         </button>

//         {/* Dots */}
//         <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 md:bottom-20">
//           {slides.map((slide, index) => (
//             <button
//               key={slide.id}
//               type="button"
//               aria-label={`Show slide ${index + 1}`}
//               onClick={() => setActive(index)}
//               className={`h-2.5 rounded-full border border-white transition-all ${
//                 active === index ? "w-7 bg-white" : "w-2.5 bg-transparent"
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Stats bar */}
//       <div className="relative z-20 border-t border-white/10 bg-[#323A45]">
//         <div className="mx-auto grid max-w-[1170px] grid-cols-3 gap-2 px-4 py-3 text-center sm:py-4">
//           {stats.map((stat) => (
//             <div key={stat.label}>
//               <div className="text-lg font-bold sm:text-2xl">{stat.value}</div>
//               <div className="text-[11px] text-[#C6C6C6] sm:text-sm">
//                 {stat.label}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSlider;

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const icons = {
  cloud: (
    <path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7Z" />
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <path d="M7 7h.01M7 17h.01" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  support: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="2.5" y="13" width="4" height="6" rx="1.5" />
      <rect x="17.5" y="13" width="4" height="6" rx="1.5" />
      <path d="M19.5 19c0 1.5-2 2.5-5 2.5" />
    </>
  ),
};

const Icon = ({ name, className = "h-6 w-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {icons[name]}
  </svg>
);

// All slides use the site theme: #323A45, #505B95, #727CB6, #C6C6C6
const slides = [
  {
    id: "cloud",
    icon: "cloud",
    tag: "Cloud Solutions",
    heading: "Move Your Business to the",
    highlight: "Cloud",
    text: "We plan, migrate and manage your workloads on AWS, Azure and Google Cloud, so your systems stay fast, secure and cost-efficient.",
    points: ["Cloud migration", "Managed cloud", "Cost optimization"],
    cta: { label: "Get a Free Consultation", to: "/contact" },
    bg: "from-[#323A45] via-[#505B95] to-[#727CB6]",
    chips: ["AWS", "Azure", "GCP"],
  },
  {
    id: "infra",
    icon: "server",
    tag: "Infrastructure Services",
    heading: "Reliable, Scalable",
    highlight: "Infrastructure",
    text: "From networks and servers to containers and automation, we build and maintain the backbone your business depends on.",
    points: ["Network & servers", "Docker & Kubernetes", "DevOps automation"],
    cta: { label: "Talk to Our Experts", to: "/contact" },
    bg: "from-[#727CB6] via-[#505B95] to-[#323A45]",
    chips: ["K8s", "Docker", "Terraform"],
  },
  {
    id: "security",
    icon: "shield",
    tag: "Cyber Security",
    heading: "Keep Your Business",
    highlight: "Secure",
    text: "Security audits, threat monitoring and data protection to defend your cloud and network from modern cyber attacks.",
    points: ["Security audits", "24/7 monitoring", "Compliance support"],
    cta: { label: "Request a Security Audit", to: "/contact" },
    bg: "from-[#323A45] via-[#3F4770] to-[#505B95]",
    chips: ["IAM", "SIEM", "Zero Trust"],
  },
  {
    id: "support",
    icon: "support",
    tag: "Managed IT Support",
    heading: "Your Trusted IT",
    highlight: "Partner",
    text: "Round-the-clock monitoring, maintenance and quick support from our team, so you can focus on growing your business.",
    points: ["24/7 support", "Proactive monitoring", "Fast response"],
    cta: { label: "Get a Free Quote", to: "/contact" },
    bg: "from-[#505B95] via-[#727CB6] to-[#8E97CC]",
    chips: ["Monitoring", "Backup", "Helpdesk"],
  },
];

// Placeholder numbers: replace with your real ones
const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "100+", label: "Happy Clients" },
  { value: "24/7", label: "Support" },
];

const INTERVAL = 6000;

const HeroSlider = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setActive((current) => (current + 1) % slides.length),
    [],
  );
  const prev = () =>
    setActive((current) => (current - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(next, INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused, next, active]);

  return (
    <section
      className="relative w-full overflow-hidden border-b-2 border-[#C6C6C6] bg-[#323A45] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured services"
    >
      <div className="relative min-h-[540px] sm:min-h-[480px] md:min-h-[460px] lg:min-h-[520px]">
        {slides.map((slide, index) => {
          const isActive = active === index;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 bg-gradient-to-br ${slide.bg} transition-opacity duration-700 ${
                isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {/* Decorative background */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

              <div className="relative mx-auto grid h-full max-w-[1170px] items-center gap-8 px-5 pb-20 pt-10 sm:px-8 md:grid-cols-2 md:pb-16 md:pt-12">
                {/* Text */}
                <div
                  className={`transition-all duration-700 ${
                    isActive ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur sm:text-sm">
                    <Icon name={slide.icon} className="h-4 w-4" />
                    {slide.tag}
                  </span>

                  <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                    {slide.heading}{" "}
                    <span className="rounded-[2px] bg-white px-2 text-[#505B95]">
                      {slide.highlight}
                    </span>
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
                    {slide.text}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {slide.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full bg-white/15 px-3 py-1 text-xs text-white backdrop-blur sm:text-sm"
                      >
                        ✓ {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      to={slide.cta.to}
                      className="rounded-[4px] bg-white px-5 py-3 text-sm font-semibold text-[#505B95] shadow-lg transition hover:bg-[#C6C6C6] sm:text-base"
                    >
                      {slide.cta.label}
                    </Link>
                    {/* <Link
                      to="/#services"
                      className="rounded-[4px] border border-white/70 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#505B95] sm:text-base"
                    >
                      Our Services
                    </Link> */}
                  </div>
                </div>

                {/* Visual (hidden on phones to keep it clean) */}
                <div className="hidden items-center justify-center md:flex">
                  <div className="relative flex h-64 w-64 items-center justify-center lg:h-80 lg:w-80">
                    <div className="absolute inset-0 rounded-full border border-white/30" />
                    <div className="absolute inset-6 rounded-full border border-white/20" />
                    <div className="absolute inset-12 rounded-full bg-white/15 backdrop-blur" />
                    <Icon
                      name={slide.icon}
                      className="relative h-24 w-24 text-white lg:h-32 lg:w-32"
                    />
                    {slide.chips.map((chip, i) => (
                      <span
                        key={chip}
                        className="absolute rounded-md bg-white px-3 py-1 text-xs font-semibold text-[#505B95] shadow"
                        style={{
                          top: ["4%", "50%", "88%"][i],
                          left: ["62%", "-8%", "58%"][i],
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Arrows */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={prev}
          className="absolute left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#323A45]/60 text-xl transition hover:bg-[#323A45] sm:flex"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={next}
          className="absolute right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#323A45]/60 text-xl transition hover:bg-[#323A45] sm:flex"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 md:bottom-20">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-2.5 rounded-full border border-white transition-all ${
                active === index ? "w-7 bg-white" : "w-2.5 bg-transparent"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-20 border-t border-white/10 bg-[#323A45]">
        <div className="mx-auto grid max-w-[1170px] grid-cols-3 gap-2 px-4 py-3 text-center sm:py-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-lg font-bold sm:text-2xl">{stat.value}</div>
              <div className="text-[11px] text-[#C6C6C6] sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;