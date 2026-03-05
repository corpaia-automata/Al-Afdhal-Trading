import LogoLoop from "./logoLoop";

const clientLogos = [
  { src: "/clients/logo-1.jpg", alt: "Client 1" },
  { src: "/clients/logo-2.jpg", alt: "Client 2" },
  { src: "/clients/logo-3.png", alt: "Client 3" },
  { src: "/clients/logo-4.png", alt: "Client 4" },
  { src: "/clients/logo-5.png", alt: "Client 5" },
  { src: "/clients/logo-6.jpg", alt: "Client 6" },
  { src: "/clients/logo-7.png", alt: "Client 7" },
  { src: "/clients/logo-8.jpg", alt: "Client 8" },
  { src: "/clients/logo-9.png", alt: "Client 9" },
  { src: "/clients/logo-10.jpg", alt: "Client 10" },
  { src: "/clients/logo-13.png", alt: "Client 11" },
  { src: "/clients/logo-12.png", alt: "Client 12" },
];

function ClientLogoSection() {
  return (
    <section className="bg-white py-12 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-10 relative z-10">
        {/* Left: Heading */}
        <div className="lg:w-[30%] text-center lg:text-left px-6  mb-8 lg:mb-0 lg:px-2">
          <h3 className="text-3xl lg:text-4xl sm:text-left font-extrabold text-gray-900 leading-snug mb-3">
            We serve these
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#db4a4a] lg:ml-6">
              major brands
            </span>
          </h3>

          <p className="text-sm text-left text-gray-500 mt-3 max-w-md mx-auto lg:hidden">
            We proudly serve top brands and businesses, providing exceptional
            services and solutions that drive success on Al Afdhal.
          </p>
        </div>

        {/* Right: Logo Marquee */}
        <div className="relative h-[100px] w-full overflow-hidden">
          <LogoLoop
            logos={clientLogos}
            speed={120}
            direction="right"
            logoHeight={78}
            gap={40}
            pauseOnHover
            scaleOnHover
            ariaLabel="Our clients"
          />

          {/* Left + Right Fade Effect */}
          <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
          <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}

export default ClientLogoSection;
