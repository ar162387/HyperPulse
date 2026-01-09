"use client";

import Image from "next/image";

const apps = [
    { name: "AI Face Editor", image: "/apps/AI Face Editor.jpg" },
    { name: "AspireAi", image: "/apps/AspireAi.png" },
    { name: "Charging Animation", image: "/apps/Charging Animation.png" },
    { name: "Cleanify", image: "/apps/Cleanify.png" },
    { name: "Decora AI", image: "/apps/Decora AI.png" },
    { name: "Klapit", image: "/apps/Klapit.jpg" },
    { name: "Pix Editor", image: "/apps/Pix Editor.jpg" },
    { name: "Pixel AI", image: "/apps/Pixel AI.png" },
    { name: "Smart PDF Scanner", image: "/apps/Smart PDF Scanner.png" },
    { name: "Tattoome", image: "/apps/Tattoome.png" },
    { name: "Video Downloader", image: "/apps/Video Downloader.png" },
    { name: "Video Player", image: "/apps/Video Player.png" },
    { name: "Voice Changer", image: "/apps/Voice Changer.png" },
    { name: "WallHub", image: "/apps/WallHub.png" },
    { name: "Picsly", image: "/apps/picsly.png" },
];

export default function AppsMarquee() {
    return (
        <section id="products" className="section bg-grid-pattern relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-[#00D4FF]/5 blur-[100px] rounded-full" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="section-title">
                        Our Published <span className="gradient-text">Apps</span>
                    </h2>
                    <p className="section-subtitle mx-auto mt-4">
                        Trusted by millions of users worldwide across various platforms.
                    </p>
                </div>

                {/* Marquee Container */}
                <div className="relative">
                    {/* Gradient Overlays */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

                    {/* Marquee Track */}
                    <div className="overflow-hidden">
                        <div className="flex gap-8 animate-marquee-seamless">
                            {/* Render apps 4 times for seamless loop */}
                            {[...Array(4)].map((_, setIndex) => (
                                apps.map((app, index) => (
                                    <div
                                        key={`${app.name}-${setIndex}-${index}`}
                                        className="flex-shrink-0 group cursor-pointer"
                                    >
                                        <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-[#0066FF] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(0,102,255,0.5)]">
                                            <Image
                                                src={app.image}
                                                alt={app.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <p className="text-xs text-[#888888] text-center mt-2 group-hover:text-white transition-colors truncate w-24">
                                            {app.name}
                                        </p>
                                    </div>
                                ))
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee-seamless {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(calc(-100% / 4));
                    }
                }

                .animate-marquee-seamless {
                    animation: marquee-seamless 40s linear infinite;
                    width: max-content;
                }

                .animate-marquee-seamless:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
}
