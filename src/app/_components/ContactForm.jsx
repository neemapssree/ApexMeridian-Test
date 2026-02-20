'use client';

import { useState } from 'react';

export default function ContactForm() {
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
                            value={formData.fullName}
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
    );
}
