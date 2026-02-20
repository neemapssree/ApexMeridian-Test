import Image from "next/image";
import { Award, Users, Target, ShieldCheck } from "lucide-react";

export const metadata = {
    title: "About Us | Apex Meridian Strategic Advisory",
    description: "Learn about Apex Meridian's commitment to strategic excellence, our story of pioneering solutions, and the core values that drive our results-oriented approach.",
};

const values = [
    {
        title: "Integrity First",
        description: "We maintain the highest ethical standards, ensuring every strategic move is built on a foundation of trust.",
        icon: <ShieldCheck className="w-6 h-6 text-[#C9AA5F]" />,
    },
    {
        title: "Client-Centric",
        description: "Your objectives are our priority. We tailor every strategy to align perfectly with your long-term goals.",
        icon: <Users className="w-6 h-6 text-[#C9AA5F]" />,
    },
    {
        title: "Results Oriented",
        description: "We don't just plan; we execute. Our success is measured by the tangible growth and protection of your capital.",
        icon: <Target className="w-6 h-6 text-[#C9AA5F]" />,
    },
    {
        title: "Industry Excellence",
        description: "Leveraging decades of top-tier experience to deliver insights that define market leaders.",
        icon: <Award className="w-6 h-6 text-[#C9AA5F]" />,
    }
];

export default function AboutPage() {
    return (
        <main className="w-full">
            {/* Hero Section */}
            <section className="relative pt-40 pb-20 md:pt-60 md:pb-32 bg-[#0C271A] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/pattern.png" alt="Apex Meridian characteristic pattern background" fill className="object-cover opacity-30" />
                </div>
                <div className="container relative z-10 mx-auto px-4 text-center">
                    <span className="inline-block text-[#C9AA5F] text-[14px] font-medium tracking-[0.2em] uppercase mb-6">About Apex Meridian</span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-light tracking-tight leading-tight font-inria-serif mb-8">
                        Our Commitment to <br />
                        <span className="text-[#C9AA5F]">Strategic Excellence</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-white/70 text-lg md:text-xl font-light leading-relaxed">
                        Redefining the standard for strategic advisory through elite expertise and an unwavering focus on execution since 2012.
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20 md:py-32 bg-[#F6F1E8]">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="md:w-1/2">
                            <h2 className="text-3xl md:text-5xl text-[#0C271A] font-inria-serif leading-tight mb-8">
                                A Decade of <br />
                                <span className="text-[#C9AA5F]">Pioneering Solutions</span>
                            </h2>
                            <div className="space-y-6 text-[#5C6970] text-lg leading-relaxed font-inter">
                                <p>
                                    Founded on the belief that complexity is an opportunity for competitive advantage, Apex Meridian has grown into a premier strategic advisory firm for private equity and growth-focused CEOs.
                                </p>
                                <p>
                                    Our journey began with a small team of former partners from top-tier firms who saw a gap in the market: the need for advisory that doesn&apos;t just deliver a report, but stays through the execution.
                                </p>
                                <p>
                                    Today, we are proud to have guided over $2B in capital initiatives, building lasting capabilities for our clients across multiple continents.
                                </p>
                            </div>
                        </div>
                        <div className="md:w-1/2 relative h-[400px] md:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-[#0C271A]/10 z-10" />
                            <Image
                                src="/assets/pattern.png"
                                alt="Apex Meridian strategic solutions illustration"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-20 md:py-32 bg-[#0C271A] relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16 md:mb-24">
                        <span className="text-[#B39347] text-[14px] font-medium tracking-[0.1em] uppercase mb-4 block">Our DNA</span>
                        <h2 className="text-3xl md:text-5xl text-white font-inria-serif">The Values That Drive Us</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <div key={index} className="rounded-2xl p-[1px] bg-gradient-to-b from-white/20 to-transparent">
                                <div className="bg-[#0C271A] rounded-2xl p-8 h-full flex flex-col">
                                    <div className="bg-[#C9AA5F1A] rounded-lg p-3 w-fit mb-6">
                                        {value.icon}
                                    </div>
                                    <h3 className="text-xl font-inria-serif text-white mb-4">{value.title}</h3>
                                    <p className="text-white/60 font-inter text-sm leading-relaxed">
                                        {value.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Stats/Impact */}
            <section className="py-20 md:py-24 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <span className="block text-4xl md:text-6xl font-inria-serif text-[#0C271A] mb-2">$2B+</span>
                            <span className="text-gray-500 uppercase tracking-widest text-xs">Guided Capital</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-4xl md:text-6xl font-inria-serif text-[#0C271A] mb-2">12+</span>
                            <span className="text-gray-500 uppercase tracking-widest text-xs">Years Experience</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-4xl md:text-6xl font-inria-serif text-[#0C271A] mb-2">150+</span>
                            <span className="text-gray-500 uppercase tracking-widest text-xs">Strategic Deployments</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-4xl md:text-6xl font-inria-serif text-[#0C271A] mb-2">100%</span>
                            <span className="text-gray-500 uppercase tracking-widest text-xs">Client Discretion</span>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
