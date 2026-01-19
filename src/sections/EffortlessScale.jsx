import React from 'react'

const EffortlessScale = () => {
    return (
        <div className='w-full flex flex-col items-center justify-center gap-12 px-6 py-16 lg:flex-row lg:gap-32 lg:py-24 bg-gray-200'>
            <div className='flex shrink-0 items-center justify-center'>
                <img
                    src="/collaborate-main.webp"
                    alt="developer first"
                    className="h-auto w-[280px] sm:w-[320px] lg:w-[450px]"
                />
            </div>
            <div className='flex max-w-2xl flex-col gap-6 text-center lg:text-left'>
                <h1 className='text-3xl font-extrabold sm:text-4xl lg:text-5xl'>
                    Effortless Scale
                </h1>
                <p className='text-lg font-bold text-gray-500 sm:text-xl'>
                    Enterprise-grade permissions without enterprise-grade complexity
                </p>
                <p className='text-base leading-relaxed text-gray-700 sm:text-lg'>
                    As a local app leveraging Git for collaboration,
                    <span className='font-bold text-amber-500'>
                        all of your existing permissions and controls automatically cascade to Bruno.</span>
                    From role-based access, to audit logs, to secret management, there's no additional configuration needed. Scale your API program without scaling your security overhead.
                </p>
            </div>
        </div>
    )
}

export default EffortlessScale
