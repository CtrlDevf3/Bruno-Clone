import React from 'react';

const TrustedBy = () => {
  const logos = [
    { src: "/github.svg", alt: "GitHub" },
    { src: "/capitalone.svg", alt: "Capital One" },
    { src: "/mercedesbenz.svg", alt: "Mercedes Benz" },
    { src: "/comcast.svg", alt: "Comcast" },
    { src: "/fedex.svg", alt: "FedEx" },
    { src: "/tesco.svg", alt: "Tesco" },
  ];

  return (
    <div className="mx-auto max-w-7xl flex items-center justify-center px-6 py-16 sm:py-24 lg:px-8">
      <div className="gap-10">
        {/* Heading */}
        <div className="shrink-0 text-center">
          <h2 className="text-5xl font-bold tracking-tight text-gray-900">
            Trusted by
          </h2>
        </div>

        {/* Logos Grid */}
        <div className="w-full max-w-4xl mt-10">
          <ul className="grid grid-cols-2 items-center gap-8 sm:grid-cols-3 md:gap-12 lg:grid-cols-6">
            {logos.map((logo, index) => (
              <li key={index} className="flex justify-center">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-8 w-auto object-contain opacity-90 transition-all duration-300 hover:opacity-100 grayscale hover:grayscale-0 sm:h-10"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TrustedBy;