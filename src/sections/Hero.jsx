import React from "react";
import HeroCard from "../components/HeroCard";

const Hero = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Announcement Banner */}
      <div className="w-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600">
        <div className="mx-auto w-full max-w-7xl px-4 py-3">
          <p className="flex flex-wrap items-center justify-center gap-2 text-center text-[10px] font-medium text-amber-950 sm:text-sm md:text-base">
            <span className="inline-flex items-center rounded-full bg-white/30 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide sm:text-xs">
              New
            </span>
            <span className="inline-block">
              Bruno <span className="font-bold">v3 is released!</span> Try
              Workspaces, YAML support, Inbuilt Terminal, Refreshed UI, and more!
              <span className="ml-1 cursor-pointer font-semibold underline underline-offset-4 hover:text-amber-900 transition whitespace-nowrap">
                Download ↗
              </span>
            </span>
          </p>
        </div>
      </div>

      {/* Hero Content Section */}
      <section className="relative mt-12 sm:mt-20 lg:mt-24">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight">
            Reinventing the API Client
          </h1>

          <p className="mx-auto mt-6 max-w-3xl px-2 text-base text-gray-600 sm:text-lg md:text-xl">
            Bruno is a{" "}
            <span className="font-bold text-amber-500">fully local</span> and{" "}
            <span className="font-bold text-amber-500">Git-native</span> solution
            to accelerate and secure API work and collaboration.
          </p>

          {/* CTA Buttons - Stacks on mobile, side-by-side on sm+ */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 px-4 sm:flex-row sm:px-0">
            <button className="w-full sm:w-auto rounded-lg bg-gradient-to-r from-amber-400 to-amber-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl sm:text-base">
              Get Started
            </button>

            <button className="w-full sm:w-auto rounded-lg border border-amber-500 px-8 py-3.5 text-sm font-semibold text-amber-600 transition-all duration-300 hover:bg-amber-50 sm:text-base">
              Docs
            </button>
          </div>
        </div>
      </section>

      {/* Hero Cards Section */}
      <div className="mt-16 sm:mt-24">
        <HeroCard />
      </div>

      {/* Responsive Hero Image Container */}
      <div className="mx-auto mt-12 flex max-w-6xl items-center justify-center px-4 pb-12 sm:mt-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden">
          <img 
            src="/public/bruno-homepage.webp" 
            alt="Bruno Dashboard Preview" 
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;