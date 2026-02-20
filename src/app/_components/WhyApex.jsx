import { Briefcase, Building2, TrendingUp } from "lucide-react";
import Image from "next/image";

const why = [
    {
        title: "Elite Expertise",
        description: "Our team comprises former partners from top-tier firms and seasoned operating executives.",
        icon: "/assets/expertise.svg",
    },
    {
        title: "Collaborative Partnership",
        description: "We work alongside your team,building lasting capabilities-not just delivering reports.",
        icon: '/assets/people.svg',
    },
    {
        title: "Execution Focus",
        description: "Strategy is only as good as its implementation. We stay until results are realized.",
        icon: '/assets/focus.svg',
    },
    {
        title: "Confidential & Discreet",
        description: "Trusted by boards and investors with the most sensitive strategic initiatives.",
        icon: '/assets/confidential.svg',
    }
];

const WhyApex = () => {
    return (
        <section className="bg-[#0C271A] py-20 md:py-35 px-1 md:px-4 relative" id="why-us">
            <Image src="/assets/background.svg" alt="Apex Meridian branding background pattern" title="Branding Background" fill className="hidden md:block absolute top-[100px] md:top-[52px] left-[5%] z-99 opacity-[20%]" />
            <Image src="/assets/background-mob.svg" alt="Apex Meridian branding background pattern mobile" title="Branding Background" fill className="block md:hidden absolute top-[100px] md:top-[52px] left-[5%] z-99 opacity-[20%]" style={{ objectFit: "none" }} />
            <div className="container mx-auto md:flex gap-10">
                <div className="md:w-1/2 mb-13 md:mb-0">
                    <span className="font-inter text-[#B39347] text-[14px] font-medium tracking-[0.1em] uppercase mb-4 block">WHY APEX MERIDIAN</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#fff] leading-tight mb-8 font-inria-serif">
                        The Strategic Partner Leaders&nbsp;Trust
                    </h2>
                    <p className="text-[#9AA6AC] text-xl font-inter leading-relaxed mb-7">
                        For over a decade, we&apos;ve guided industry leaders through pivotal
                        moments—from transformative acquisitions to market-defining growth initiatives.
                    </p>
                    <div className="max-w-[206px] md:max-w-[289px] rounded-[20px] p-[1px] bg-gradient-to-r from-white/50 via-gray-400/50 to-gray-400/50">
                        <div className="bg-[#0C271A] rounded-[20px] py-7 px-8 md:px-12">
                            <span className="text-[#B39347] text-4xl md:text-7xl uppercase text-center md:text-start">$ 2B+</span>
                            <p className="text-[#9AA6AC] text-[18px] md:text-[24px] mt-4">in guided capital initiatives</p>
                        </div>
                    </div>
                </div>
                <div className="md:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-5 flex flex-wrap relative">
                    <Image src="/assets/ellipse.svg" alt="Apex Meridian decorative element" title="Decorative Ellipse" fill className="hidden md:block absolute bottom-0 right-0 opacity-[80%] z-9" />
                    {why.map((item, index) => (
                        <div key={index} className="h-flex rounded-[20px] p-[1px] bg-gradient-to-r from-white/50 via-gray-400/50 to-gray-400/50 flex flex-column">
                            <div className="bg-[#0C271A] rounded-[20px] p-7 pb-10 space-y-3">
                                <div className="bg-[#C9AA5F1A] rounded-[6px] p-2 w-[39px] h-[38px]">
                                    <Image src={item.icon} alt={`${item.title} icon`} title={item.title} width={56} height={56} className="mb-5" />
                                </div>
                                <h3 className="text-2xl font-inria-serif text-[#fff]">{item.title}</h3>
                                <p className="text-[#F7F7F7B0] font-inter text-[15px] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                <Image src="/assets/ellipse-mob.svg" alt="Apex Meridian decorative element mobile" title="Decorative Ellipse Mobile" fill className="visible md:hidden absolute bottom-0 right-0 opacity-[80%]" />
            </div>
        </section>
    );
};

export default WhyApex;
