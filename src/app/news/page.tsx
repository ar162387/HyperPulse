import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

// Mock Data
const newsArticles = [
    {
        id: 1,
        title: "HyperPulse Raises Series B Round Led by Sequoia",
        category: "Company News",
        date: "October 12, 2025",
        image: "/apps/AspireAi.png", // Using existing app images as placeholders for now
        description: "We are thrilled to announce our latest funding round to accelerate our mission of global app scaling.",
        isHot: true,
        readTime: "5 min read",
    },
    {
        id: 2,
        title: "Introducing Smart Analytics 2.0",
        category: "Product Update",
        date: "September 28, 2025",
        image: "/apps/Cleanify.png",
        description: "Our new analytics dashboard provides deeper insights into user behavior and retention metrics.",
        readTime: "3 min read",
    },
    {
        id: 3,
        title: "How to Optimize Your App Store Presence",
        category: "Guides",
        date: "September 15, 2025",
        image: "/apps/Decora AI.png",
        description: "Learn the best practices for ASO and how to get your app discovered by millions of users.",
        readTime: "4 min read",
    },
    {
        id: 4,
        title: "HyperPulse Expands to Asian Markets",
        category: "Expansion",
        date: "August 30, 2025",
        image: "/apps/Pixel AI.png",
        description: "We are opening new offices in Tokyo and Seoul to better serve our growing customer base in Asia.",
        readTime: "2 min read",
    },
    {
        id: 5,
        title: "The Future of Mobile Advertising",
        category: "Industry Insights",
        date: "August 10, 2025",
        image: "/apps/Tattoome.png",
        description: "Predictions and trends for the mobile ad ecosystem in 2026 and beyond.",
        readTime: "6 min read",
    },
];

export default function NewsPage() {
    const hotArticle = newsArticles.find((article) => article.isHot);
    const latestArticles = newsArticles.filter((article) => !article.isHot);

    return (
        <div className="bg-[#0a0a0a] min-h-screen flex flex-col font-sans text-white">
            <Header />

            <main className="relative flex-grow pt-32 pb-20 px-6 overflow-hidden">
                <div className="container mx-auto relative z-10">


                    {/* Hot Article (Hero) */}
                    {hotArticle && (
                        <div className="mb-20">
                            <div className="group relative rounded-3xl overflow-hidden transition-all duration-300">
                                <div className="grid grid-cols-1 lg:grid-cols-2">
                                    {/* Image Side */}
                                    <div className="relative h-[400px] lg:h-auto overflow-hidden rounded-2xl">
                                        <Image
                                            src={hotArticle.image}
                                            alt={hotArticle.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent lg:hidden" />
                                    </div>

                                    {/* Content Side */}
                                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                                        <div className="flex items-center gap-4 mb-4 text-sm font-medium">
                                            <span className="text-[#00D4FF] uppercase tracking-wider">{hotArticle.category}</span>
                                            <span className="text-[#666666]">•</span>
                                            <span className="text-[#888888]">{hotArticle.date}</span>
                                        </div>
                                        <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight group-hover:text-[#0066FF] transition-colors">
                                            {hotArticle.title}
                                        </h2>
                                        <p className="text-[#888888] text-lg mb-8 line-clamp-3">
                                            {hotArticle.description}
                                        </p>
                                        <Link href="#" className="inline-flex items-center gap-2 text-white font-semibold hover:gap-3 transition-all group/link">
                                            Read more
                                            <svg className="w-5 h-5 text-[#0066FF] group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Latest Articles Grid */}
                    {/* Latest Articles Grid */}
                    <div className="max-w-5xl mx-auto">
                        <div className="mb-8 border-b border-white/10 pb-4">
                            <h3 className="text-2xl font-bold text-white">Latest Articles</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                            {latestArticles.map((article) => (
                                <Link
                                    href="#"
                                    key={article.id}
                                    className="group flex items-start gap-5 hover:-translate-y-1 transition-transform duration-300"
                                >
                                    {/* Image */}
                                    <div className="relative w-40 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-white/5">
                                        <Image
                                            src={article.image}
                                            alt={article.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col py-1">
                                        <h3 className="text-lg font-bold mb-3 leading-snug group-hover:text-[#0066FF] transition-colors line-clamp-3">
                                            {article.title}
                                        </h3>

                                        <div className="flex items-center gap-2 text-xs font-medium text-[#666666]">
                                            <span className="uppercase tracking-wider">{article.category}</span>
                                            <span>•</span>
                                            <span>{article.date}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Background Gradients */}
                <div className="absolute bottom-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <div className="absolute bottom-[-30%] left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-purple-900/30 rounded-full blur-[120px] mix-blend-screen" />
                    <div className="absolute bottom-[-10%] left-[5%] w-[600px] h-[600px] bg-[#0066FF]/20 rounded-full blur-[120px] mix-blend-screen" />
                    <div className="absolute bottom-[-10%] right-[5%] w-[600px] h-[600px] bg-[#00D4FF]/20 rounded-full blur-[120px] mix-blend-screen" />
                </div>
            </main>

            <Footer />
        </div>
    );
}
