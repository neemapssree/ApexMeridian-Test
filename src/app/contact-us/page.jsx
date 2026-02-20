'use client';

import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import { useState } from 'react';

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
    const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', message: '' });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await fetch('https://formspree.io/f/xeezbkbp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
                setFormData({ fullName: '', email: '', phone: '', message: '' });
            } else {
                const data = await response.json();
                setStatus({ type: 'error', message: data.errors ? data.errors.map(e => e.message).join(', ') : 'Something went wrong.' });
            }
        } catch (error) {
            setStatus({ type: 'error', message: 'Failed to send message. Please try again later.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="w-full">
            {/* Hero Section */}
            <section className="relative pt-40 pb-20 md:pt-60 md:pb-32 bg-[#0C271A] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/assets/pattern.png" alt="pattern" fill className="object-cover opacity-30" />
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
                            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50">
                                <h3 className="text-2xl md:text-3xl font-inria-serif text-[#0C271A] mb-8">Send Us a Message</h3>

                                {status.message && (
                                    <div className={`mb-8 p-4 rounded-xl text-sm ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {status.message}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="fullName"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                className="w-full rounded-xl border border-gray-100 bg-gray-50/50 px-6 py-4 focus:border-[#C9AA5F] focus:ring-1 focus:ring-[#C9AA5F] outline-none transition-all placeholder:text-gray-400"
                                                required
                                                disabled={isSubmitting}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="john@example.com"
                                                className="w-full rounded-xl border border-gray-100 bg-gray-50/50 px-6 py-4 focus:border-[#C9AA5F] focus:ring-1 focus:ring-[#C9AA5F] outline-none transition-all placeholder:text-gray-400"
                                                required
                                                disabled={isSubmitting}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+971 00 000 0000"
                                            className="w-full rounded-xl border border-gray-100 bg-gray-50/50 px-6 py-4 focus:border-[#C9AA5F] focus:ring-1 focus:ring-[#C9AA5F] outline-none transition-all placeholder:text-gray-400"
                                            required
                                            disabled={isSubmitting}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">How can we help?</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell us about your strategic priorities..."
                                            rows="5"
                                            className="w-full rounded-xl border border-gray-100 bg-gray-50/50 px-6 py-4 focus:border-[#C9AA5F] focus:ring-1 focus:ring-[#C9AA5F] outline-none transition-all resize-none placeholder:text-gray-400"
                                            disabled={isSubmitting}
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full md:w-auto px-12 py-4 bg-[#0C271A] hover:bg-[#1a3a2a] text-white font-semibold rounded-full transition-all shadow-lg hover:shadow-[#0C271A]/20 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed`}
                                    >
                                        {isSubmitting ? 'Sending Request...' : 'Send Message'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
