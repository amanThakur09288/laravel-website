// const IntroSection = () => {
//   return (
//     <section className="bg-white px-4 pb-2 pt-8 sm:px-6 sm:pt-10 lg:px-0 lg:pt-10">
//       <div className="mx-auto w-full max-w-[1170px]">
//         <div className="py-5 text-center sm:py-7">
//           <h1 className="m-0 text-2xl font-normal uppercase text-[#333] sm:text-3xl">
//             NETWORX TECHNOLOGIES
//           </h1>

//           <p className="mx-auto mt-3 max-w-4xl text-base leading-7 text-[#777] sm:text-lg">
//             Networx Technologies providing flawless and unique solutions in IT
//             services to global clients for a long time now.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default IntroSection;
// import { Link } from "react-router-dom";

// const highlights = [
//   "Hands-on labs in Cloud, Infrastructure and Security",
//   "Industry-focused learning paths and certification prep",
//   "Experienced trainers and real-world projects",
// ];

// const IntroSection = () => {
//   return (
//     // Extra bottom padding so the service cards below can overlap this section
//     <section className="bg-[#F3F4FA] px-4 pb-28 pt-10 sm:px-6 sm:pb-32 sm:pt-14 lg:px-0">
//       <div className="mx-auto grid w-full max-w-[1170px] items-center gap-8 lg:grid-cols-2 lg:gap-12">
//         {/* Left: text */}
//         <div className="text-center lg:text-left">
//           <span className="inline-block rounded-full bg-[#727CB6]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#505B95]">
//             About Us
//           </span>

//           <h1 className="mt-4 text-2xl font-bold uppercase text-[#323A45] sm:text-3xl lg:text-4xl">
//             Networx Technologies
//           </h1>

//           <div className="mx-auto mt-3 h-1 w-16 rounded bg-[#727CB6] lg:mx-0" />

//           <p className="mt-5 text-base leading-7 text-[#666] sm:text-lg">
//             We help learners and businesses grow with practical training and
//             reliable solutions in Cloud, Infrastructure and Security.
//           </p>

//           <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
//             <Link
//               to="/courses"
//               className="rounded-[4px] bg-[#727CB6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#505B95]"
//             >
//               View Courses
//             </Link>
//             <Link
//               to="/contact"
//               className="rounded-[4px] border border-[#727CB6] px-5 py-3 text-sm font-semibold text-[#727CB6] transition hover:bg-[#727CB6] hover:text-white"
//             >
//               Contact Us
//             </Link>
//           </div>
//         </div>

//         {/* Right: highlights */}
//         <ul className="space-y-3">
//           {highlights.map((item) => (
//             <li
//               key={item}
//               className="flex items-start gap-3 rounded-lg border border-[#C6C6C6]/60 bg-white p-4 shadow-sm"
//             >
//               <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#727CB6] text-xs text-white">
//                 ✓
//               </span>
//               <span className="text-sm leading-6 text-[#555] sm:text-base">
//                 {item}
//               </span>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </section>
//   );
// };

// export default IntroSection;
import { Link } from "react-router-dom";

const highlights = [
  "End-to-end Cloud, Infrastructure and Security services",
  "Experienced engineers and certified experts",
  "24/7 support and on-time delivery",
];

const IntroSection = () => {
  return (
    // Extra bottom padding so the service cards below can overlap this section
    <section className="bg-[#F3F4FA] px-4 pb-28 pt-10 sm:px-6 sm:pb-32 sm:pt-14 lg:px-0">
      <div className="mx-auto grid w-full max-w-[1170px] items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Left: text */}
        <div className="text-center lg:text-left">
          <span className="inline-block rounded-full bg-[#727CB6]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#505B95]">
            About Us
          </span>

          <h1 className="mt-4 text-2xl font-bold uppercase text-[#323A45] sm:text-3xl lg:text-4xl">
            Networx Technologies
          </h1>

          <div className="mx-auto mt-3 h-1 w-16 rounded bg-[#727CB6] lg:mx-0" />

          <p className="mt-5 text-base leading-7 text-[#666] sm:text-lg">
            We provide reliable IT services to businesses around the world,
            including Cloud, Infrastructure and Cyber Security solutions.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              to="/contact"
              className="rounded-[4px] bg-[#727CB6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#505B95]"
            >
              Get a Free Quote
            </Link>
            {/* <Link
              to="/#services"
              className="rounded-[4px] border border-[#727CB6] px-5 py-3 text-sm font-semibold text-[#727CB6] transition hover:bg-[#727CB6] hover:text-white"
            >
              Our Services
            </Link> */}
          </div>
        </div>

        {/* Right: highlights */}
        <ul className="space-y-3">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-lg border border-[#C6C6C6]/60 bg-white p-4 shadow-sm"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#727CB6] text-xs text-white">
                ✓
              </span>
              <span className="text-sm leading-6 text-[#555] sm:text-base">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default IntroSection;
