import { Briefcase, Building2, TrendingUp } from "lucide-react";
import Image from "next/image";

const services = [
    {
        title: "M&A Transaction Advisory",
        description: "Navigate complex deals with precision and maximize value creation.",
        icon: "/assets/service-1.svg",
        points: [
            "Due diligence acceleration",
            "Synergy identification & capture",
            "Post-merger integration planning"
        ]
    },
    {
        title: "Corporate Transformation",
        description: "Reimagine operations to unlock sustainable competitive advantage.",
        icon: '/assets/service-2.svg',
        points: [
            "Operating model redesign",
            "Digital capability building",
            "Change management excellence"
        ]
    },
    {
        title: "Growth Strategy",
        description: "Identify and capture your next horizon of profitable growth.",
        icon: '/assets/service-3.svg',
        points: [
            "Market entry strategy",
            "Portfolio optimization",
            "Revenue acceleration programs"
        ]
    }
];

const Services = () => {
    return (
        <section className="bg-[#F6F1E8] pt-15 pb-5 md:py-24 px-1 md:px-4" id="services">
            <div className="container mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                    <span className="font-inter text-[#B39347] text-[14px] font-medium tracking-[0.1em] uppercase mb-4 block">Our Services</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0C271A] mb-4 md:mb-8 font-inria-serif leading-tight">
                        Strategic Solutions for Complex&nbsp;Challenges
                    </h2>
                    <p className="text-[#333333]/70 text-sm md:text-xl font-inter leading-relaxed">
                        We partner with leadership teams to solve their most critical strategic and operational challenges, delivering measurable impact.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-12">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white rounded-[2.5rem] p-8 md:p-10 flex flex-col items-start transition-all hover:shadow-xl group">
                            <Image src={service.icon} alt={`${service.title} icon`} title={service.title} width={56} height={56} className="mb-5" />
                            <h3 className="text-xl md:text-3xl font-inria-serif text-[#0C271A] mb-4">{service.title}</h3>
                            <p className="text-[#5C6970] font-inter mb-4 text-[16px] leading-relaxed">
                                {service.description}
                            </p>
                            <hr className="w-[48px] h-[1px] bg-[#C9AA5E] border-0 mb-5" />
                            <ul className="mt-auto space-y-3">
                                {service.points.map((point, i) => (
                                    <li key={i} className="flex items-center gap-3 text-[#5C6970] font-inter text-sm md:text-[16px]">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#76A783]" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section >
    );
};

export default Services;
