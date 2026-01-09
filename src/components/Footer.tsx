import Link from "next/link";

const socialLinks = [
    {
        name: "LinkedIn",
        href: "https://linkedin.com",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        name: "Instagram",
        href: "https://instagram.com",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.163 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
        ),
    },
    {
        name: "Twitter",
        href: "https://twitter.com",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
];

const bigLinks = [
    { name: "SERVICES", href: "#services", color: "hover:text-[#0066FF]" },
    { name: "PRODUCTS", href: "#products", color: "hover:text-[#00D4FF]" },
    { name: "PROCESS", href: "#process", color: "hover:text-[#8B5CF6]" },
];

export default function Footer() {
    return (
        <footer className="relative bg-[#0a0a0a] min-h-[80vh] flex flex-col pt-32 lg:pt-40 overflow-hidden">

            {/* Massive Background Text - The Texture */}
            <div className="absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-full select-none pointer-events-none opacity-[0.03]">
                <h1 className="text-[18vw] font-black text-center text-white leading-none tracking-tighter whitespace-nowrap">
                    HYPERPULSE
                </h1>
            </div>

            {/* Content Container */}
            <div className="container mx-auto px-6 relative z-10 flex-1 flex flex-col">

                {/* 1. CTA Section */}
                <div className="flex flex-col items-center justify-center text-center mb-20 lg:mb-32">
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                        Ready to <span className="text-[#0066FF]">Hyper-Scale?</span>
                    </h2>
                    <p className="text-[#888888] text-lg md:text-xl font-medium mb-10 max-w-2xl leading-relaxed">
                        Building something innovative? Got a bold idea?<br className="hidden md:block" />
                        Let's join forces and make it happen.
                    </p>
                    <a
                        href="#submit-app"
                        className="btn-primary group !text-lg !px-8 !py-4"
                    >
                        Start now
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform inline-block ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>

                {/* 2. Divider & Big Navigation */}
                <div className="border-t border-white/5 pt-12 lg:pt-20 flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-24 mb-20">

                    {/* Brand Info */}
                    <div className="max-w-sm">
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <span className="text-3xl font-bold text-white group-hover:opacity-80 transition-opacity">
                                Hyper<span className="text-[#0066FF]">Pulse</span>
                            </span>
                        </Link>
                        <p className="text-[#888888] text-lg font-medium leading-relaxed">
                            Empowering developers to reach global scale with data-driven publishing solutions.
                        </p>
                    </div>

                    {/* Oversized Navigation Links */}
                    <nav className="flex flex-col gap-4 lg:gap-6 w-full lg:w-auto lg:items-end">
                        {bigLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-5xl md:text-7xl font-bold text-white/90 transition-all duration-300 ${link.color} hover:pl-4`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                </div>

                {/* 3. Bottom Bar */}
                <div className="mt-auto border-t border-white/5 py-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#0a0a0a]/50 backdrop-blur-sm">
                    <p className="text-[#666666] text-sm">
                        © 2026 HyperPulse. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#666666] hover:text-white transition-colors p-2"
                                aria-label={social.name}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

            </div>
        </footer>
    );
}
