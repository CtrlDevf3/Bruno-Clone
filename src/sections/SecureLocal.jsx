import React from 'react'

const SecureLocal = () => {
  return (
     <div className='mx-auto flex max-w-7xl flex-col items-center justify-center gap-12 px-6 py-16 lg:flex-row lg:gap-32 lg:py-24'>
      {/* Content Section */}
      <div className='flex max-w-2xl flex-col text-center lg:text-left'>
        <h1 className='text-3xl font-extrabold sm:text-4xl lg:text-5xl'>
          Secure & Local
        </h1>
        <p className='text-lg font-bold text-gray-500 sm:text-xl mt-6'>
          Own your data
        </p>
        <p className='mt-6 text-base leading-relaxed text-gray-700 sm:text-lg'>
          <span className='font-bold text-amber-500'>
           Bruno never syncs any of your data to the cloud
          </span>
           and there's not even the concept of a login or account. We don't have visibility into what you're inputting into Bruno, and we certainly
        </p>
         <span className='font-bold text-amber-500'>
          {""} aren't training any AI models with your data.
          </span>
          Your data stays on your machine and can only be intentionally shared via Git or some other file transfer method.
      </div>

      {/* Image Section */}
      <div className='flex shrink-0 items-center justify-center'>
        <img 
          src="/secure-main.webp" 
          alt="developer first" 
          className="h-auto w-[280px] sm:w-[320px] lg:w-[450px]"
        />
      </div>
    </div>
  )
}

export default SecureLocal
