// const ClientSection = () => {
//   return (
//     <section
//       id="contact"
//       className="parallax-fixed bg-[#323A45] bg-cover bg-center bg-no-repeat px-4 py-12 sm:px-6 sm:py-16 lg:px-0 lg:py-[65px]"
//       style={{
//         backgroundImage:
//           "linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.25)), url('/images/1.jpg')",
//       }}
//     >
//       <div className="mx-auto grid w-full max-w-[1170px] grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
//         <div className="flex items-center justify-center text-center">
//           <h2 className="m-0 text-3xl font-normal uppercase leading-[1.35] text-white drop-shadow-[0_0_10px_rgba(0,0,0,.2)] sm:text-[38px] lg:text-[42px] lg:leading-[70px]">
//             CLIENTS COME FIRST IN EVERYTHING WE DO.
//           </h2>
//         </div>

//         <div className="flex items-center justify-center text-center">
//           <p className="m-0 max-w-[550px] text-sm font-medium uppercase leading-7 text-white sm:text-[15px]">
//             WE INVEST IN RELATIONSHIPS WITH OUR CLIENTS. OUR COMMITMENT IS TO
//             CONTINUE TO BUILD ON OUR PAST SUCCESSES WITH PROVIDING UNMATCHED
//             SERVICES THAT ARE VERY COMPETITIVELY PRICED. SERVICES AND SOLUTION
//             OFFERED BY US GIVE DISTINCTIVE AND INDIVIDUALISTIC TASTE TO THE
//             CLIENTS’ BUSINESS.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ClientSection;

import { Link } from "react-router-dom";

const values = [
  { title: "Client First", text: "Your goals guide every decision we make." },
  { title: "Fair Pricing", text: "Quality services at competitive prices." },
  { title: "Long-term Support", text: "We stay with you after delivery." },
];

const ClientSection = () => {
  return (
    <section
      id="contact"
      className="parallax-fixed bg-[#323A45] bg-cover bg-center bg-no-repeat px-4 py-12 sm:px-6 sm:py-16 lg:px-0 lg:py-[65px]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(50,58,69,.88), rgba(80,91,149,.82)), url('/images/1.jpg')",
      }}
    >
      <div className="mx-auto w-full max-w-[1170px]">
        {/* Top: heading + text */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="text-center lg:text-left">
            <h2 className="m-0 text-3xl font-bold uppercase leading-tight text-white sm:text-4xl lg:text-[42px]">
              Clients Come First In Everything We Do
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded bg-white lg:mx-0" />
          </div>

          <div className="text-center lg:text-left">
            <p className="m-0 text-sm leading-7 text-white/90 sm:text-base">
              We build strong, long-term relationships with our clients. Our
              commitment is to keep delivering reliable Cloud, Infrastructure
              and Security services at competitive prices, tailored to your
              business.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                to="/contact"
                className="rounded-[4px] bg-white px-5 py-3 text-sm font-semibold text-[#505B95] shadow-lg transition hover:bg-[#C6C6C6]"
              >
                Get a Free Quote
              </Link>
              <Link
                to="/contact"
                className="rounded-[4px] border border-white/70 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#505B95]"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom: value cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {values.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-white/20 bg-white/10 p-5 text-center backdrop-blur"
            >
              <h3 className="m-0 text-base font-semibold uppercase text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/80">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientSection;
