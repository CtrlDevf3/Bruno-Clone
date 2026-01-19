import React from 'react';

const HeroCard = () => {
    const cards = [
        { img: '/Features-1.svg', heading: "Developer First", desc: "Open-source, extensible, and fast. We're building the best API Client, not a platform." },
        { img: "/Features-2.svg", heading: "Native Git", desc: "Git is the universal standard for versioning. Treat your API collections as you would code." },
        { img: "/Features-3.svg", heading: "Local Only", desc: "It's your data and it should stay that way. Bruno doesn't sync any of your data to any cloud." },
        { img: "/Features-4.svg", heading: "Designed for Scale", desc: "Existing permissions and policies automatically cascade to Bruno." },
    ];

    return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-start gap-4 rounded-xl border border-gray-200 p-6 transition-all hover:shadow-md  sm:flex-row lg:flex-col xl:flex-row"
                    >
                        <div className="shrink-0">
                            <img
                                src={card.img}
                                alt={card.heading}
                                className="h-12 w-12 object-contain"
                            />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-lg font-bold leading-tight">
                                {card.heading}
                            </h3>              <p className="text-sm leading-relaxed">
                                {card.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HeroCard;