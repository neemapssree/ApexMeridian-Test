import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import ContactForm from "../_components/ContactForm";

export const metadata = {
    title: "Contact Us | Apex Meridian Strategic Advisory",
    description: "Connect with our senior strategic advisors for confidential consultations. Ready to discuss your next strategic move? Our partners are available globally.",
};

const contactInfo = [
    {
        title: "Global Headquarters",
        content: "Level 42, Emirates Towers, Dubai, UAE",
        icon: <MapPin className="w-6 h-6 text-[#C9AA5F]" />,
    },
    {
        title: "Direct Inquiries",
        content: "advisory@apexmeridian.com",
        icon: <Mail className="w-6 h-6 text-[#C9AA5F]" />,
    },
    {
        title: "Telephone",
        content: "+971 4 444 4444",
        icon: <Phone className="w-6 h-6 text-[#C9AA5F]" />,
    },
    {
        title: "Consultation Hours",
        content: "Mon - Fri: 09:00 - 18:00 GST",
        icon: <Clock className="w-6 h-6 text-[#C9AA5F]" />,
    }
];

export default function ContactPage() {
    return (
        <main className="w-full">
            {/* Hero Section */}
            <section className="relative pt-40 pb-20 md:pt-60 md:pb-32 bg-[#0C271A] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/pattern.png" alt="Apex Meridian characteristic texture background" fill className="object-cover opacity-30" />
                </div>
                <div className="container relative z-10 mx-auto px-4 text-center">
                    <span className="inline-block text-[#C9AA5F] text-[14px] font-medium tracking-[0.2em] uppercase mb-6">Contact Us</span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-light tracking-tight leading-tight font-inria-serif mb-8">
                        Connect with Our <br />
                        <span className="text-[#C9AA5F]">Strategic Advisors</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-white/70 text-lg md:text-xl font-light leading-relaxed">
                        Ready to discuss your next strategic move? Our senior partners are available for confidential consultations.
                    </p>
                </div>
            </section>

            <section className="py-20 md:py-32 bg-[#F6F1E8]">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-16">
                        {/* Contact Info Sidebar */}
                        <div className="lg:w-1/3">
                            <h2 className="text-3xl md:text-4xl text-[#0C271A] font-inria-serif leading-tight mb-12">
                                Office <br />
                                <span className="text-[#C9AA5F]">Global Reach</span>
                            </h2>

                            <div className="space-y-10">
                                {contactInfo.map((info, index) => (
                                    <div key={index} className="flex gap-6 group">
                                        <div className="bg-white/80 rounded-xl p-4 shadow-sm group-hover:bg-[#C9AA5F1A] transition-colors h-fit">
                                            {info.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-[#0C271A] font-semibold mb-1 uppercase tracking-wider text-xs">{info.title}</h3>
                                            <p className="text-[#5C6970] text-lg font-light">{info.content}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:w-2/3">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
