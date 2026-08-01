"use client";

import { useState } from "react";
import { X, Calendar, CheckCircle, Send } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Hero Visuals",
    message: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-sans">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-lg sm:max-w-xl 2xl:max-w-2xl bg-[#0e0e14] border border-gray-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8 2xl:p-10 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 sm:py-12 text-center space-y-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 flex items-center justify-center mx-auto">
              <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>

            <h3 className="text-xl sm:text-2xl 2xl:text-3xl font-semibold text-white">
              Request Received
            </h3>

            <p className="text-xs sm:text-sm 2xl:text-base text-gray-400 max-w-md mx-auto font-light">
              Thank you for getting in touch with Apisomi. Our strategy team will contact you within 24 hours to schedule your consultation.
            </p>

            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-400 rounded-full hover:bg-cyan-300 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium uppercase tracking-widest text-cyan-400">
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule a Meeting</span>
              </div>
              <h3 className="text-xl sm:text-2xl 2xl:text-3xl font-semibold text-white">
                Book a Call with Apisomi
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 font-light">
                Select your interest and let us know about your creative project.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-400 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-400 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-400 mb-1">
                    Company / Brand
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Brand Name"
                    className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-400 mb-1">
                    Service Area
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Hero Visuals">Hero Visuals & CGI</option>
                    <option value="Content Solutions">Content Solutions & AI</option>
                    <option value="Immersive XR">Immersive XR & 3D Web</option>
                    <option value="Applied R&D">Applied R&D Partnerships</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-gray-400 mb-1">
                  Project Details
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your campaign timelines, goals, or requirements..."
                  className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-400 rounded-xl hover:bg-cyan-300 transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Request</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
