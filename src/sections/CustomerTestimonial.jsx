
import React, { useRef, useEffect } from 'react';

const CustomerTestimonial = () => {
  const scrollRef = useRef(null);

  // Your real data
  const testimonials = [
    {
      desc: "“It's been a while now, since I've been using Bruno the open-source, lite weight, fast software for testing API's. Bruno has been bringing in lots and lots of surprises and keeps you excited for what's coming up next.”",
      name: "Vysakh Rajeev",
      handle: "@vysakh-rajeev",
      platform: "linkedin",
      img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vysakh"
    },
    {
      desc: "“Postman sunsetted scratchpad, making impossible to manage your assets locally: you have to create an account and use their cloud. Unacceptable for businesses. Alternative? Bruno, git friendly and an exponentially growing community 👏🏼 ”",
      name: "Arnaud",
      handle: "@arnaduga",
      platform: "twitter",
      img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arnaud"
    },
    {
      desc: "“Oh wow how have I never heard of Bruno until today?! Like Postman but you can commit *readable* collections, using this has been amazing 🤯 ”",
      name: "Tobias Davis",
      handle: "@saibotsivad",
      platform: "twitter",
      img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tobias"
    },
    {
      desc: "“Bye Postman, hello Bruno. For API pentesting, it has always been an annoying API client, now it's always connected, log in and use... Bruno is light, fast, you can work collaboratively.”",
      name: "Liam Backend",
      handle: "@liam_dev",
      platform: "twitter",
      img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Liam"
    }
  ];

  // We triple the data to create a buffer on both sides for seamlessness
  const infiniteData = [...testimonials, ...testimonials, ...testimonials];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // Initialization: Move to the middle set of cards immediately
    const cardWidth = 432; // card 400px + gap 32px
    container.scrollLeft = cardWidth * testimonials.length;

    // Auto-scroll logic
    const interval = setInterval(() => {
      handleScroll('right');
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleInfiniteReset = () => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 432;
    const totalSetWidth = cardWidth * testimonials.length;

    // Boundary Check: If we reach the last set, jump back to middle set instantly
    if (container.scrollLeft >= totalSetWidth * 2) {
      container.scrollTo({ left: container.scrollLeft - totalSetWidth, behavior: 'auto' });
    }
    // If we reach the first set, jump to middle set instantly
    else if (container.scrollLeft <= totalSetWidth - cardWidth) {
      container.scrollTo({ left: container.scrollLeft + totalSetWidth, behavior: 'auto' });
    }
  };

  const handleScroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 432;
    if (direction === 'right') {
      container.scrollTo({ left: container.scrollLeft + cardWidth, behavior: 'smooth' });
    } else {
      container.scrollTo({ left: container.scrollLeft - cardWidth, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-[#f8f9fa] py-24 overflow-hidden">
      <div className="mx-auto w-full">
        <h2 className="mb-20 text-center text-5xl font-bold tracking-tight text-gray-900">
          Customer Testimonials
        </h2>

        <div className="relative group">
          <div
            ref={scrollRef}
            onScroll={handleInfiniteReset}
            className="no-scrollbar flex gap-8 overflow-x-auto pb-12 pt-4 scroll-smooth snap-x snap-mandatory"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              paddingLeft: 'calc(50% - 200px)', // Centers the middle card (half of 400px)
              paddingRight: 'calc(50% - 200px)'
            }}
          >
            {infiniteData.map((card, index) => (
              <div
                key={index}
                className="w-[85vw] shrink-0 snap-center rounded-xl bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 sm:w-[400px]"
              >
                <div className="mb-10 min-h-[140px]">
                  <p className="text-[17px] leading-[1.6] text-gray-400 font-normal">
                    {card.desc}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <img src={card.img} alt="" className="h-11 w-11 rounded-full bg-gray-50 border border-gray-100" />
                  <div className="flex flex-col">
                    <h4 className="text-[16px] font-bold text-gray-800">{card.name}</h4>
                    <div className="flex items-center gap-1.5 text-sm text-gray-400/80">
                      {card.platform === 'linkedin' ? (
                        <svg className="h-4 w-4 opacity-50" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                      ) : (
                        <svg className="h-3.5 w-3.5 opacity-50" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z"/></svg>
                      )}
                      <span>{card.handle}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls - Matching the photo precisely */}
          <div className="mt-10 flex justify-center gap-4">
            <button
              onClick={() => handleScroll('left')}
              className="flex h-11 w-12 items-center justify-center rounded-md border border-gray-100 bg-white shadow-sm transition-all hover:bg-gray-50 active:scale-90"
            >
              <svg className="h-5 w-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="flex h-11 w-12 items-center justify-center rounded-md border border-gray-100 bg-white shadow-sm transition-all hover:bg-gray-50 active:scale-90"
            >
              <svg className="h-5 w-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerTestimonial;