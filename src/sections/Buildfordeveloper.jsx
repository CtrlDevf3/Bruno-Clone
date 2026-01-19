import React from 'react';

const Buildfordeveloper = () => {
  return (
    <div className='mx-auto flex max-w-7xl flex-col items-center justify-center gap-12 px-6 py-16 lg:flex-row lg:gap-32 lg:py-24'>
      {/* Content Section */}
      <div className='flex max-w-2xl flex-col gap-6 text-center lg:text-left'>
        <h1 className='text-3xl font-extrabold sm:text-4xl lg:text-5xl'>
          Built by and for <span className='block'> Developers</span>
        </h1>
        <p className='text-lg font-bold text-gray-500 sm:text-xl'>
          An API Client, not a Platform
        </p>
        <p className='text-base leading-relaxed text-gray-700 sm:text-lg'>
          Bruno is an open-source challenger to the movement of turning everything into a bloated "platform".
          <span className='font-bold text-amber-500'>
            {" "}A devtool should be extensible and work with the other tools in your stack... not against them
          </span>
          . We're bringing the API Client back to reality - and to developers.
        </p>
      </div>

      {/* Image Section */}
      <div className='flex shrink-0 items-center justify-center'>
        <img 
          src="/developer-first.svg" 
          alt="developer first" 
          className="h-auto w-[280px] sm:w-[320px] lg:w-[450px]"
        />
      </div>
    </div>
  );
};

export default Buildfordeveloper;