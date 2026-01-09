"use client";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-dot-pattern">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient Orbs */}
                <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-[#0066FF]/20 blur-[120px] animate-pulse-glow" />
                <div className="absolute bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-[#00D4FF]/15 blur-[100px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#7B2FFF]/10 blur-[150px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Content */}
                    <div className="flex flex-col gap-8 animate-fade-in-up">


                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                            Hyper-Scale Your App to{" "}
                            <span className="gradient-text">Millions</span>
                        </h1>

                        <p className="text-lg md:text-xl text-[#888888] max-w-xl leading-relaxed">
                            Submit your app for hyper-scaling. We provide sales acceleration and
                            powerful tools for revenue teams to streamline outreach, engagement,
                            and deal-closing processes.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="#submit-app" className="btn-primary text-center">
                                Submit Your App
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-8 pt-8 border-t border-white/10">
                            <div>
                                <div className="text-3xl font-bold gradient-text">500+</div>
                                <div className="text-sm text-[#666666]">Apps Published</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold gradient-text">8M+</div>
                                <div className="text-sm text-[#666666]">Downloads</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold gradient-text">$100M+</div>
                                <div className="text-sm text-[#666666]">Revenue Generated</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Visual */}
                    <div className="relative flex items-center justify-center lg:justify-end">
                        {/* Main Visual Container */}
                        <div className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px]">
                            {/* Rotating Ring */}
                            <div className="absolute inset-0 rounded-full border border-[#0066FF]/20 animate-rotate-slow" />
                            <div className="absolute inset-12 rounded-full border border-[#00D4FF]/10 animate-rotate-slow" style={{ animationDirection: "reverse", animationDuration: "25s" }} />

                            {/* Center Glow */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-[#0066FF]/20 via-[#00D4FF]/10 to-transparent blur-3xl animate-pulse-glow" />
                            </div>

                            {/* Floating App Icons */}
                            {/* Icon 1: Game - Top */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center justify-center animate-float group hover:border-[#0066FF]/50 transition-all duration-300" style={{ animationDelay: "0s" }}>
                                <svg className="w-10 h-10 text-[#00D4FF] group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>

                            {/* Icon 2: Mobile - Top Right */}
                            <div className="absolute top-[15%] right-[10%] w-16 h-16 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center justify-center animate-float group hover:border-[#0066FF]/50 transition-all duration-300" style={{ animationDelay: "1s" }}>
                                <svg className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                            </div>

                            {/* Icon 3: Rocket - Bottom Right */}
                            <div className="absolute bottom-[20%] right-[5%] w-20 h-20 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center justify-center animate-float group hover:border-[#0066FF]/50 transition-all duration-300" style={{ animationDelay: "2s" }}>
                                <svg className="w-10 h-10 text-[#0066FF] group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </div>

                            {/* Icon 4: Diamond - Bottom */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center justify-center animate-float group hover:border-[#0066FF]/50 transition-all duration-300" style={{ animationDelay: "0.5s" }}>
                                <svg className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>

                            {/* Icon 5: Lightning - Bottom Left */}
                            <div className="absolute bottom-[20%] left-[5%] w-20 h-20 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center justify-center animate-float group hover:border-[#0066FF]/50 transition-all duration-300" style={{ animationDelay: "2.5s" }}>
                                <svg className="w-10 h-10 text-[#00D4FF] group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>

                            {/* Icon 6: Target - Top Left */}
                            <div className="absolute top-[15%] left-[10%] w-16 h-16 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex items-center justify-center animate-float group hover:border-[#0066FF]/50 transition-all duration-300" style={{ animationDelay: "1.5s" }}>
                                <svg className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M22 12h-4l-3 9L9 3l-3 9H2" />
                                </svg>
                            </div>

                            {/* Center Icon */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-3xl bg-[#0066FF] shadow-[0_0_50px_rgba(0,102,255,0.4)] flex items-center justify-center animate-float overflow-hidden group" style={{ animationDuration: "4s" }}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <svg className="w-14 h-14 md:w-20 md:h-20 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
        </section>
    );
}
