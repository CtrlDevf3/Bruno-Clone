import React from 'react'

const CollaborateGit = () => {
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
                   Collaborate via Git
                   </h1>
                <p className='text-lg font-bold text-gray-500 sm:text-xl'>
                    Or any version control system of your choice
                </p>
                <p className='text-base leading-relaxed text-gray-700 sm:text-lg'>
                    <span className='font-bold text-amber-500'>
                    Bruno stores everything as folders and text files on your filesystem.</span>
                    This means you can treat them just as you would code, even co-locating with the codebase they're relevant to. Improve discoverability as you'll have a logical source of truth.
                </p>
            </div>
        </div>
    )
}

export default CollaborateGit
