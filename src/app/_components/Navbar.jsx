"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LucideMenu, Menu, MenuIcon, MenuSquare, X } from "lucide-react";
import ModalForm from "./ModalForm";
import Modal from "./Modal";
import { useModal } from "../context/ModalContext";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isModalOpen, openModal, closeModal } = useModal();

    const openMenu = () => setIsMenuOpen(true);
    const closeMenu = () => setIsMenuOpen(false);

    const handleOpenModal = () => {
        openModal();
        setIsMenuOpen(false); // Close menu when opening modal
    }

    const navLinks = [
        { name: "Services", href: "/#services" },
        { name: "About", href: "/about" },
        { name: "Why Us", href: "/#why-us" },
        { name: "Approach", href: "/#approach" },
        { name: "Contact Us", href: "/contact-us" },
    ];

    return (
        <>
            <nav className="absolute top-0 left-0 w-full py-6 z-50">
                <div className="container flex justify-between items-center md:px-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/">
                            <Image src="/assets/logo.svg" alt="Apex Meridian - Tier-1 Strategic Advisory Logo" width={220} height={40} className="w-auto h-10 lg:h-12" priority />
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <ul className="flex items-center gap-8 bg-white/5 backdrop-blur-md border border-white/20 rounded-full px-8 py-2.5 text-white/90 text-xl">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="hover:text-white transition-colors">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:block">
                        <button
                            onClick={openModal}
                            className="bg-[#C9AA5F] hover:bg-[#b8994f] text-[#0C271A] px-6 py-2.5 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-xl cursor-pointer"
                        >
                            Schedule Consultation
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 text-white/80 hover:text-white"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Overlay */}
                <div className={`fixed inset-0 bg-[#0C271A] z-50 transition-transform duration-300 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="p-6 flex flex-col h-full">
                        <div className="flex justify-between items-center mb-12">
                            <Image src="/assets/logo.svg" alt="Apex Meridian Logo" width={150} height={35} />
                            <button onClick={() => setIsMenuOpen(false)} className="text-white">
                                <X size={28} />
                            </button>
                        </div>
                        <ul className="space-y-8">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="text-2xl font-light text-white/90"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto pb-12">
                            <button
                                onClick={handleOpenModal}
                                className="block w-full text-center bg-[#C9AA5F] text-[#0C271A] px-8 py-4 rounded-xl font-bold cursor-pointer"
                            >
                                Schedule Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
            <Modal isOpen={isModalOpen} onClose={closeModal}>
                <ModalForm />
            </Modal>
        </>
    );
};

export default Navbar;
