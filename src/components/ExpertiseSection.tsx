"use client";

import Image from "next/image";

const expertiseData = [
    {
        title: "User Acquisition",
        description: "Leverage our network to acquire users at scale with optimized CAC and high-quality traffic sources.",
        image: "/images/expertise/user_acquisition_icon_1767877097191.png",
    },
    {
        title: "Motion Design",
        description: "Create stunning visuals and animations that capture attention and drive engagement across platforms.",
        image: "/images/expertise/motion_design_icon_1767877115990.png",
    },
    {
        title: "BI",
        description: "Data-driven insights and analytics to understand user behavior and optimize performance metrics.",
        image: "/images/expertise/business_intelligence_icon_1767877129884.png",
    },
    {
        title: "Growth",
        description: "Strategic growth hacking techniques to accelerate your app's journey from launch to market leader.",
        image: "/images/expertise/growth_icon_1767877151456.png",
    },
    {
        title: "ASO",
        description: "App Store Optimization to maximize visibility, improve rankings, and increase organic downloads.",
        image: "/images/expertise/aso_icon_1767877177845.png",
    },
    {
        title: "Support",
        description: "Dedicated support team to help you navigate challenges and ensure smooth operations 24/7.",
        image: "/images/expertise/support_icon_1767877192621.png",
    },
    {
        title: "Funding",
        description: "Access to investment opportunities and financial resources to fuel your app's growth trajectory.",
        image: "/images/expertise/funding_icon_1767877207669.png",
    },
    {
        title: "App Review",
        description: "Thorough quality assurance and review process to ensure your app meets the highest standards.",
        image: "/images/expertise/app_review_icon_1767877224623.png",
    },
];

export default function ExpertiseSection() {
    return (
        <section id="services" className="section bg-grid-pattern relative">
            {/* Background Accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#0066FF]/5 blur-[100px] rounded-full" />

            <div className="container-wide mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="section-title">
                        Our <span className="gradient-text">Capabilities</span>
                    </h2>
                    <p className="section-subtitle mx-auto mt-4">
                        Comprehensive solutions to accelerate your app's growth and maximize revenue potential.
                    </p>
                </div>

                {/* Expertise Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4">
                    {expertiseData.map((item, index) => (
                        <div
                            key={item.title}
                            className="card group cursor-pointer overflow-hidden !p-0 h-full flex flex-col"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="relative w-full aspect-square bg-white/5 group-hover:bg-white/10 transition-colors duration-300">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                            <div className="px-1 py-4 flex flex-col flex-grow text-center">
                                <h3 className="text-[13px] font-semibold text-white mb-1 group-hover:text-[#0066FF] transition-colors whitespace-nowrap overflow-hidden text-overflow-ellipsis uppercase tracking-wider">
                                    {item.title}
                                </h3>
                                <p className="text-[#888888] text-[11px] leading-tight">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
