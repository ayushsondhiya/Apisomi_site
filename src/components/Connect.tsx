"use client";

import { useState } from "react";

interface ConnectProps {
  onOpenBooking: () => void;
}

export default function Connect({ onOpenBooking }: ConnectProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) return;
    setSubmitted(true);
  };

  return (
    <section id="connect" className="py-16 sm:py-24 2xl:py-36 bg-white text-black border-t border-gray-200 font-sans">
      <div className="max-w-site px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 2xl:gap-24 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <span className="text-xs 2xl:text-sm font-medium uppercase tracking-widest text-gray-500">
              + Connect
            </span>

            <h2 className="text-fluid-heading font-light leading-tight text-black">
              Get in touch to discuss your content needs, brand strategy, or anything else.
            </h2>

            <div className="pt-2 sm:pt-4">
              <button
                onClick={onOpenBooking}
                className="px-5 sm:px-7 2xl:px-9 py-2.5 sm:py-3.5 2xl:py-4 text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-white bg-black rounded-full hover:bg-gray-800 transition-colors"
              >
                Book a call
              </button>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-6 bg-gray-50 p-6 sm:p-8 2xl:p-12 rounded-2xl border border-gray-200">
            {submitted ? (
              <div className="py-8 sm:py-12 text-center space-y-3">
                <h3 className="text-2xl 2xl:text-3xl font-light text-black">Thank you!</h3>
                <p className="text-xs sm:text-sm 2xl:text-lg text-gray-600">
                  Your message has been sent. We will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 2xl:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 2xl:gap-6">
                  <div>
                    <label className="block text-xs 2xl:text-sm font-medium text-gray-700 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 2xl:py-3.5 bg-white border border-gray-300 rounded-lg text-xs sm:text-sm 2xl:text-base text-black focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs 2xl:text-sm font-medium text-gray-700 mb-1">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 2xl:py-3.5 bg-white border border-gray-300 rounded-lg text-xs sm:text-sm 2xl:text-base text-black focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 2xl:gap-6">
                  <div>
                    <label className="block text-xs 2xl:text-sm font-medium text-gray-700 mb-1">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 2xl:py-3.5 bg-white border border-gray-300 rounded-lg text-xs sm:text-sm 2xl:text-base text-black focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs 2xl:text-sm font-medium text-gray-700 mb-1">
                      Telephone
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 2xl:py-3.5 bg-white border border-gray-300 rounded-lg text-xs sm:text-sm 2xl:text-base text-black focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs 2xl:text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 2xl:py-3.5 bg-white border border-gray-300 rounded-lg text-xs sm:text-sm 2xl:text-base text-black focus:outline-none focus:border-black resize-none"
                  />
                </div>

                <div className="flex items-start gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-0.5 rounded border-gray-300 flex-shrink-0"
                  />
                  <label htmlFor="consent" className="text-[11px] sm:text-xs 2xl:text-sm text-gray-600 leading-relaxed font-light">
                    I have read and accepted the{" "}
                    <a href="/privacy-policy" className="underline text-black font-medium">
                      Privacy Policy
                    </a>{" "}
                    and I consent to the use of my data.
                  </label>
                </div>

                <button
                  type="submit"
                  className="px-6 sm:px-8 py-3 text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-white bg-black rounded-full hover:bg-gray-800 transition-colors w-full sm:w-auto"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
