'use client';

import { ArrowRight } from "lucide-react";
import { useModal } from "../context/ModalContext";
import Image from "next/image";

const HomeBanner = () => {
    const { openModal } = useModal();
    return (
        <>
            <section className="relative flex min-h-screen items-center justify-center overflow-hidden pb-20 md:pb-30 pt-20">
                {/* Background Gradient */}
                <div
                    className="absolute inset-0 z-10"
                    style={{
                        backgroundImage: "linear-gradient(180.34deg, #0C271A 24.92%, #143828 40.27%, #2F5E4A 54.75%, #9EB8AA 77.19%, #F6F1E8 97.20%)"
                    }}
                />

                <div className="absolute inset-0 z-11">
                    <Image src="/assets/pattern.png" alt="Apex Meridian characteristic texture background" title="Strategic Excellence Background" fill className="object-cover" priority />
                </div>

                {/* Content */}
                <div className="container relative z-20 mx-auto px-4 text-center mt-30">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                        <span className="w-2 h-2 rounded-full bg-[#C9AA5F]" />
                        <h1 className="text-[#DCC99B] text-[14px] tracking-wide">Strategic advisory for the bold</h1>
                    </div>

                    {/* Heading */}
                    <h1 className="max-w-4xl mx-auto mb-6">
                        <h2 className="block text-4xl md:text-6xl lg:text-7xl text-white font-light tracking-tight leading-[1.1] mb-1 font-inria-serif">Transform Complexity</h2>
                        <h2 className="block text-4xl md:text-6xl lg:text-7xl text-[#C9AA5F] font-light tracking-tight leading-[1.1] font-inria-serif">Into Competitive Advantage</h2>
                    </h1>

                    {/* Subtext */}
                    <p className="max-w-2xl mx-auto mb-8 text-white leading-tight text-md md:text-2xl font-inter">
                        Premier strategic advisory for private equity firms, corporate innovation teams, and growth-focused CEOs navigating high-stakes decisions.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-13">
                        <button
                            onClick={openModal}
                            className="text-lg cursor-pointer group flex items-center gap-2 bg-[#C9AA5F] hover:bg-[#b8994f] text-[#fff] px-8 py-2 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl w-[85%] sm:w-auto justify-center"
                        >
                            Request Strategy Session
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform font-semibold" />
                        </button>
                        <button className="text-lg cursor-pointer bg-white/5 hover:bg-white/10 text-white border border-white/20 px-8 py-2 rounded-full font-semibold backdrop-blur-sm transition-all w-[85%] sm:w-auto">
                            Explore Our Approach
                        </button>
                    </div>

                    {/* Trusted By Section */}
                    <div className="">
                        <p className="text-white text-[15px] uppercase tracking-[0.1em] font-semibold mb-8">Trusted by Industry Leaders</p>
                        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
                            {["Blackstone", "KKR", "Appolo", "Carl"].map((partner) => (
                                <span key={partner} className="text-white text-[16px] md:text-base tracking-wide">{partner}</span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Fade */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-zinc-50/10 to-transparent pointer-events-none" />
            </section>


        </>
    );
};

export default HomeBanner;
