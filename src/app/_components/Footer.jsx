import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-[#0C271A] py-16 md:py-20 px-4 border-t border-white/5" id="contact">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/">
                            <Image src="/assets/logo.svg" alt="Apex Meridian - Strategic Excellence" width={220} height={40} className="w-auto h-10 lg:h-12" />
                        </Link>
                    </div>

                    {/* Links Section */}
                    <div className="flex flex-wrap justify-between md:justify-center gap-8 md:gap-7 text-sm md:text-xl font-inter">
                        <Link href="/about" className="text-white hover:text-white transition-colors">
                            About Us
                        </Link>
                        <Link href="/#services" className="text-white hover:text-white transition-colors">
                            Services
                        </Link>
                        <Link href="/contact-us" className="text-white hover:text-white transition-colors">
                            Contact Us
                        </Link>
                    </div>

                    {/* Copyright Section */}
                    <div className="text-white text-md md:text-xl font-inter">
                        @ Apex Meridian Consulting. All Rights Reserved
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
