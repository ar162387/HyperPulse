"use client";
import Lottie from "lottie-react";
import globeAnimation from "../../public/animations/RedNetworkGlobe.json";
import revenueAnimation from "../../public/animations/Increasedrevenue.json";
import analyticsAnimation from "../../public/animations/HeartbeatLottieAnimation.json";
import analysisAnimation from "../../public/animations/Analysis.json";
import rocketAnimation from "../../public/animations/Rocket launching.json";

interface ContentSectionProps {
    id?: string;
    title: string;
    highlight?: string;
    description: string;
    features?: string[];
    ctaText?: string;
    ctaHref?: string;
    reversed?: boolean;
    visual: React.ReactNode;
    step?: number;
}

export default function ContentSection({
    id,
    title,
    highlight,
    description,
    features,
    ctaText,
    ctaHref = "#",
    reversed = false,
    visual,
    step,
}: ContentSectionProps) {
    return (
        <section id={id} className="section relative overflow-hidden h-full flex items-center">
            <div className="container mx-auto px-6">
                <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${reversed ? "lg:flex-row-reverse" : ""}`}>
                    {/* Text Content */}
                    <div className={`flex flex-col gap-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                            {title}{" "}
                            {highlight && <span className="gradient-text">{highlight}</span>}
                        </h2>

                        <p className="text-lg text-[#888888] leading-relaxed">
                            {description}
                        </p>

                        {features && features.length > 0 && (
                            <ul className="flex flex-col gap-3 mt-2">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <span className="w-5 h-5 mt-0.5 rounded-full bg-[#0066FF]/20 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-3 h-3 text-[#0066FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </span>
                                        <span className="text-[#888888]">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

                    </div>

                    {/* Visual Content */}
                    <div className={`relative ${reversed ? "lg:order-1" : "lg:order-2"}`}>
                        {visual}
                    </div>
                </div>
            </div>
        </section>
    );
}

// Pre-built visual components for content sections

export function SubmitAppVisual() {
    return (
        <div className="relative w-full max-w-[250px] mx-auto">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-red-600/10 blur-[100px] rounded-full" />

            <div className="relative z-10">
                <Lottie
                    animationData={globeAnimation}
                    loop={true}
                    className="w-full h-full"
                />
            </div>
        </div>
    );
}

export function ExpertReviewVisual() {
    return (
        <div className="relative w-full max-w-[250px] mx-auto">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-[#8B5CF6]/10 blur-[100px] rounded-full" />

            <div className="relative z-10">
                <Lottie
                    animationData={analysisAnimation}
                    loop={true}
                    className="w-full h-full"
                />
            </div>
        </div>
    );
}

export function PartnershipPlanVisual() {
    return (
        <div className="relative w-full max-w-[250px] mx-auto">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-[#00D4FF]/10 blur-[100px] rounded-full" />

            <div className="relative z-10">
                <Lottie
                    animationData={revenueAnimation}
                    loop={true}
                    className="w-full h-full"
                />
            </div>
        </div>
    );
}

export function LaunchScaleVisual() {
    return (
        <div className="relative w-full max-w-[300px] mx-auto">
            {/* Background Glow - Warmer orange for rocket launch effect */}
            <div className="absolute inset-0 bg-orange-600/10 blur-[100px] rounded-full" />

            <div className="relative z-10">
                <Lottie
                    animationData={rocketAnimation}
                    loop={true}
                    className="w-full h-full"
                />
            </div>
        </div>
    );
}
