'use client';

import { ArrowRight } from "lucide-react";
import { useModal } from "../context/ModalContext";

const CTA = () => {
    const { openModal } = useModal();
    return (
        <section className="bg-[#F6F1E8] py-15 md:py-40 px-9 md:px-4 overflow-hidden" id="approach">
            <div className="container mx-auto text-center max-w-4xl">
                <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0C271A] mb-5 md:mb-8 font-inria-serif leading-tight">
                    Ready to Navigate&nbsp;Your <br />
                    <span className="text-[#C9AA5F]">Next Strategic Move?</span>
                </h2>
                <p className="text-[#5C6970] text-md md:text-xl font-inter leading-relaxed mb-7 md:mb-12 max-w-2xl mx-auto">
                    Schedule a confidential consultation with our senior partners to discuss how we can accelerate your strategic priorities.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button
                        onClick={openModal}
                        className="w-full md:w-auto font-inter cursor-pointer bg-[#0C271A] text-md text-white px-5 sm:px-10 py-3 rounded-full font-inter font-medium flex items-center gap-2 transition-all hover:bg-[#1a3a2a] group"
                    >
                        Request Strategy Session
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button
                        onClick={openModal}
                        className="w-full md:w-auto font-inter cursor-pointer bg-white text-[#0C271A] text-md px-5 sm:px-10 py-3 rounded-full font-inter font-semibold shadow-sm transition-all hover:shadow-md border border-gray-100"
                    >
                        Request Strategy Session
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
