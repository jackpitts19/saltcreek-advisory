'use client';

import { useState } from 'react';

// Note: metadata export not supported in client components
// Consider moving metadata to a layout.tsx file in this directory if needed

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', company: '', phone: '', message: '' });
        // Reset success message after 5 seconds
        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      } else {
        setError(data.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Failed to send message. Please try emailing us directly at jack@saltcreekadvisory.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#161616]">
      {/* Header Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-24 border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-[#a4a4a4] max-w-3xl leading-relaxed">
            Ready to explore what's next? Let's start a conversation.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-4xl font-bold text-[#f7f7f7] mb-8">
              Get In Touch
            </h2>
            <p className="text-lg text-[#a4a4a4] mb-10 leading-relaxed">
              Whether you're a business owner exploring succession options or a PE firm
              seeking strategic opportunities, we begin by learning your story and
              understanding what matters most to you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="text-[#f7f5f2] text-xl mr-4 mt-1">@</div>
                <div>
                  <h3 className="font-semibold text-[#f7f7f7] mb-2 text-lg">Email</h3>
                  <a
                    href="mailto:jack@saltcreekadvisory.com"
                    className="text-[#a4a4a4] hover:text-[#f7f7f7] transition-colors"
                  >
                    jack@saltcreekadvisory.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="text-[#f7f5f2] text-xl mr-4 mt-1">📍</div>
                <div>
                  <h3 className="font-semibold text-[#f7f7f7] mb-2 text-lg">Location</h3>
                  <p className="text-[#a4a4a4]">
                    La Grange Park, Illinois
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-[#1e1e1e] rounded-lg border border-[#2a2a2a]">
              <h3 className="font-semibold text-[#f7f7f7] mb-3 text-lg">
                Confidential Inquiries
              </h3>
              <p className="text-[#a4a4a4] leading-relaxed">
                All communications are treated with the strictest confidence.
                We understand the sensitive nature of M&A discussions and maintain
                appropriate confidentiality protocols.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
            <h2 className="text-2xl font-bold text-[#f7f7f7] mb-8">
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="bg-[#1a3a1a] border border-[#2a5a2a] text-[#90ee90] px-6 py-4 rounded-lg">
                Thank you for your message! We'll get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-[#3a1a1a] border border-[#5a2a2a] text-[#ff9090] px-6 py-4 rounded-lg">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#f7f7f7] mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-[#161616] border border-[#2a2a2a] text-[#f7f7f7] rounded-md focus:ring-2 focus:ring-[#f7f5f2] focus:border-transparent transition-all disabled:opacity-50"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#f7f7f7] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-[#161616] border border-[#2a2a2a] text-[#f7f7f7] rounded-md focus:ring-2 focus:ring-[#f7f5f2] focus:border-transparent transition-all disabled:opacity-50"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-[#f7f7f7] mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-[#161616] border border-[#2a2a2a] text-[#f7f7f7] rounded-md focus:ring-2 focus:ring-[#f7f5f2] focus:border-transparent transition-all disabled:opacity-50"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#f7f7f7] mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-[#161616] border border-[#2a2a2a] text-[#f7f7f7] rounded-md focus:ring-2 focus:ring-[#f7f5f2] focus:border-transparent transition-all disabled:opacity-50"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#f7f7f7] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-[#161616] border border-[#2a2a2a] text-[#f7f7f7] rounded-md focus:ring-2 focus:ring-[#f7f5f2] focus:border-transparent transition-all disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#f7f5f2] text-[#161616] py-3 px-6 rounded-md font-medium hover:bg-[#e8e6e3] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
