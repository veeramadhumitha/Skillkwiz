import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden">
      {/* Main container with blue background */}
      <div className="absolute inset-0 flex pointer-events-none">
        <div className="w-full relative">
          {/* Top blue background */}
          <div className="absolute top-0 left-0 right-0 h-1/2">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </div>

          {/* Bottom blue background with globe */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />

            {/* Globe animation on bottom background */}
            <div className="absolute inset-0 flex justify-center items-center opacity-50 overflow-hidden">
              <img
                src="/images/homepage/home_globe.gif"
                alt=""
                className="h-full w-auto max-w-2xl object-contain"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-8 md:mb-10 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Card container with responsive stacking on mobile and fanned cards on md+ */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-0 mb-8 md:mb-10 relative h-auto md:h-[400px]">
          {/* Skill Library Card - Tilted Left on Desktop */}
          <div className="bg-white rounded-lg p-6 text-black max-w-xs w-full md:w-64 md:h-[340px] transform md:-rotate-12 lg:-rotate-[18deg] md:absolute md:left-[calc(50%-300px)] lg:left-[calc(50%-330px)] md:top-6 hover:-translate-y-2 hover:z-30 transition-all duration-300 ease-out shadow-lg z-10">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden p-1">
                <img
                  src="/images/homepage/books.gif"
                  alt="Skill Library"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Skill Library
            </h3>
            <p className="text-gray-700 text-center text-sm">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card - Center */}
          <div className="bg-white rounded-lg p-6 text-black max-w-xs w-full md:w-64 md:h-[350px] transform md:z-20 hover:-translate-y-2 hover:z-30 transition-all duration-300 ease-out shadow-xl md:relative">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden p-1">
                <img
                  src="/images/homepage/guard.gif"
                  alt="Secure Testing"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Secure Testing
            </h3>
            <p className="text-gray-700 text-center text-sm">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card - Tilted Right on Desktop */}
          <div className="bg-white rounded-lg p-6 text-black max-w-xs w-full md:w-64 md:h-[340px] transform md:rotate-12 lg:rotate-[18deg] md:absolute md:right-[calc(50%-300px)] lg:right-[calc(50%-330px)] md:top-6 hover:-translate-y-2 hover:z-30 transition-all duration-300 ease-out shadow-lg z-10">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden p-1">
                <img
                  src="/images/homepage/dollar.gif"
                  alt="Flexible Pricing"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Flexible Pricing
            </h3>
            <p className="text-gray-700 text-center text-sm">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center mt-8 md:mt-10 relative z-20">
          <h3 className="text-2xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
