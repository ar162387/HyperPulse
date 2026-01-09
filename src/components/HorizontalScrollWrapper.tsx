"use client";
import { useEffect, useRef, useState } from "react";

interface HorizontalScrollWrapperProps {
    children: React.ReactNode[];
}

export default function HorizontalScrollWrapper({ children }: HorizontalScrollWrapperProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const stickyRef = useRef<HTMLDivElement>(null);
    // Start with -1 so nothing is highlighted initially
    const [activeSlide, setActiveSlide] = useState(-1);
    // Continuous progress from 0 to (totalSlides - 1). 
    // 0 = Slide 1, 1 = Slide 2, etc.
    const [continuousProgress, setContinuousProgress] = useState(0);
    const [isInView, setIsInView] = useState(false);
    const totalSlides = children.length;

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current || !stickyRef.current) return;

            const container = containerRef.current;
            const containerRect = container.getBoundingClientRect();
            const containerTop = containerRect.top;
            const containerHeight = container.offsetHeight;
            const windowHeight = window.innerHeight;

            // Check if container is in view
            const scrollableHeight = containerHeight - windowHeight;
            const scrolledAmount = -containerTop;

            // Before entering the section
            if (scrolledAmount < 0) {
                setIsInView(false);
                setActiveSlide(-1);
                setContinuousProgress(0);
                return;
            }

            // After leaving the section
            if (scrolledAmount > scrollableHeight) {
                setIsInView(true);
                setActiveSlide(totalSlides - 1);
                setContinuousProgress(totalSlides - 1);
                return;
            }

            setIsInView(true);

            // Logic: Distribute scroll over (totalSlides - 1) transitions
            // If we have 3 slides, we make 2 moves: 1->2, 2->3
            // So range is 0 to 2
            const effectiveSegments = totalSlides - 1;
            const progressRatio = scrolledAmount / scrollableHeight;
            const rawProgress = progressRatio * effectiveSegments;

            setContinuousProgress(rawProgress);

            // Active slide Logic:
            // Switch only when we are "close" to the next slide.
            // User request: "as the 2nd content is reached it would get highlighted"
            // We use a high threshold so it flips late.
            // If rawProgress is 0.9, floor(0.9 + 0.1) = 1. So it switches at 0.9.
            // Adjust threshold to tune "stickiness"
            const switchThreshold = 0.15; // Switches approx when 85% of way to next slide
            const activeIndex = Math.floor(rawProgress + switchThreshold);

            setActiveSlide(Math.min(Math.max(activeIndex, 0), totalSlides - 1));
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // Initial call

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [totalSlides]);

    // Calculate the horizontal translation based on continuous progress
    // CORRECTED: Divide by totalSlides because percentage is relative to the total container width (300%)
    // To shift 1 slide (100vw), we need 100/3 = 33.33% shift.
    const translateX = -(continuousProgress * (100 / totalSlides));

    // Calculate line fill percentage for a given line index
    // Line 0 connects idx 0 and idx 1.
    // RESTORED: Standard 1:1 fill now that translateX is synchronized
    const getLineFillPercentage = (lineIndex: number): number => {
        const lineStart = lineIndex;
        const lineEnd = lineIndex + 1; // Standard duration

        if (continuousProgress <= lineStart) return 0;
        if (continuousProgress >= lineEnd) return 100;

        // Progress within this line's range [lineStart, lineEnd]
        const lineProgress = (continuousProgress - lineStart) / (lineEnd - lineStart);
        return lineProgress * 100;
    };

    // Check if a node should be highlighted (active or completed)
    const isNodeActive = (index: number): boolean => {
        if (!isInView) return false;
        return index <= activeSlide;
    };

    // Check if a node is the current one
    const isNodeCurrent = (index: number): boolean => {
        if (!isInView) return false;
        return index === activeSlide;
    };

    return (
        <div
            ref={containerRef}
            className="relative"
            style={{ height: `${totalSlides * 100}vh` }}
        >
            {/* Sticky container that stays in viewport */}
            <div
                ref={stickyRef}
                className="sticky top-0 h-screen overflow-hidden"
            >
                {/* Horizontal slides container */}
                <div
                    className="flex h-full transition-transform duration-100 ease-out"
                    style={{
                        width: `${totalSlides * 100}%`,
                        transform: `translateX(${translateX}%)`,
                    }}
                >
                    {children.map((child, index) => (
                        <div
                            key={index}
                            className="w-screen h-screen flex-shrink-0 flex items-center justify-center overflow-hidden"
                        >
                            <div className="w-full h-full">
                                {child}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Horizontal Timeline at Bottom - Thermometer Style */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
                    <div className="flex items-center">
                        {Array.from({ length: totalSlides }).map((_, index) => (
                            <div key={index} className="flex items-center">
                                {/* Step Node */}
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isNodeCurrent(index)
                                        ? "bg-gradient-to-br from-[#0066FF] to-[#00D4FF] shadow-[0_0_25px_rgba(0,102,255,0.5)] scale-110"
                                        : isNodeActive(index)
                                            ? "bg-[#0066FF]/80 shadow-[0_0_15px_rgba(0,102,255,0.3)]"
                                            : "bg-[#1a1a2e] border-2 border-[#0066FF]/30"
                                        }`}
                                >
                                    <span className={`text-sm font-bold transition-colors duration-300 ${isNodeActive(index) ? "text-white" : "text-[#0066FF]/50"
                                        }`}>
                                        {index + 1}
                                    </span>
                                </div>

                                {/* Connecting Line - Thermometer Effect */}
                                {index < totalSlides - 1 && (
                                    <div className="w-16 h-[3px] bg-[#0066FF]/20 relative overflow-hidden rounded-full mx-1">
                                        {/* Background glow for context */}
                                        <div
                                            className="absolute inset-0 bg-[#0066FF]/10"
                                            style={{
                                                boxShadow: isNodeActive(index) ? "0 0 8px rgba(0,102,255,0.2)" : "none"
                                            }}
                                        />
                                        {/* Animated fill - Thermometer effect */}
                                        <div
                                            className="h-full rounded-full relative overflow-hidden"
                                            style={{
                                                width: `${getLineFillPercentage(index)}%`,
                                                background: "linear-gradient(90deg, #0066FF, #00D4FF)",
                                                boxShadow: getLineFillPercentage(index) > 0
                                                    ? "0 0 10px rgba(0,102,255,0.6), 0 0 20px rgba(0,212,255,0.3)"
                                                    : "none",
                                                transition: "width 50ms linear, box-shadow 200ms ease-out"
                                            }}
                                        >
                                            {/* Glowing tip of the thermometer */}
                                            {getLineFillPercentage(index) > 0 && getLineFillPercentage(index) < 100 && (
                                                <div
                                                    className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#00D4FF]"
                                                    style={{
                                                        boxShadow: "0 0 8px rgba(0,212,255,0.8), 0 0 15px rgba(0,212,255,0.5)"
                                                    }}
                                                />
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
