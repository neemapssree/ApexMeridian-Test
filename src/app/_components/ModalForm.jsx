// components/ModalForm.jsx
'use client';

import { useState } from 'react';

const ModalForm = ({ onClose }) => {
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
        setStatus({ type: 'success', message: 'Thank you! Your message has been sent.' });
        setFormData({ fullName: '', email: '', phone: '', message: '' });
        setTimeout(() => {
          onClose(); // Close modal after delay on success
        }, 2000);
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
    <form onSubmit={handleSubmit} className="space-y-4 min-w-[300px] md:min-w-[400px]">
      <h2 className="text-2xl font-bold text-[#0C271A] font-inria-serif mb-2">Schedule Consultation</h2>
      <p className="text-gray-600 mb-4">Leave your details and we&apos;ll get back to you shortly.</p>

      {status.message && (
        <div className={`p-3 rounded-md text-sm ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {status.message}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input
          type="text"
          id="name"
          name="fullName"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
          className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#C9AA5F] focus:ring-1 focus:ring-[#C9AA5F] outline-none transition-all"
          required
          disabled={isSubmitting}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#C9AA5F] focus:ring-1 focus:ring-[#C9AA5F] outline-none transition-all"
            required
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#C9AA5F] focus:ring-1 focus:ring-[#C9AA5F] outline-none transition-all"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your strategic needs..."
          rows="4"
          className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#C9AA5F] focus:ring-1 focus:ring-[#C9AA5F] outline-none transition-all resize-none"
          disabled={isSubmitting}
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-semibold text-white bg-[#0C271A] hover:bg-[#1a3a2a] transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0C271A] ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
      >
        {isSubmitting ? 'Sending...' : 'Request Strategy Session'}
      </button>
    </form>
  );
};

export default ModalForm;
