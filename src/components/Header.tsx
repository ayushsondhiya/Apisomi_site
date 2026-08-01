"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/90 backdrop-blur-md py-3 sm:py-4 border-b border-white/10 shadow-xl"
          : "bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4 sm:py-6"
      }`}
    >
      <div className="max-w-site px-4 sm:px-8 lg:px-12 2xl:px-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="text-lg sm:text-2xl 2xl:text-3xl font-semibold tracking-tight text-white uppercase font-sans hover:opacity-80 transition-opacity"
        >
          APISOMI
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-10 2xl:gap-14 text-xs sm:text-sm 2xl:text-lg font-normal tracking-wide text-gray-300">
          <a href="#our-work" className="hover:text-white transition-colors py-1">
            Our Work
          </a>
          <a href="#what-we-do" className="hover:text-white transition-colors py-1">
            What We Do
          </a>
          <a href="#the-lab" className="hover:text-white transition-colors py-1">
            The Lab
          </a>
          <a href="#connect" className="hover:text-white transition-colors py-1">
            Connect
          </a>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenBooking}
            className="px-4 sm:px-6 2xl:px-8 py-2 sm:py-2.5 2xl:py-3.5 text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-black bg-white rounded-full hover:bg-gray-200 active:scale-95 transition-all shadow-md"
          >
            Book a call
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3 text-base text-gray-200">
            <a
              href="#our-work"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white py-1"
            >
              Our Work
            </a>
            <a
              href="#what-we-do"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white py-1"
            >
              What We Do
            </a>
            <a
              href="#the-lab"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white py-1"
            >
              The Lab
            </a>
            <a
              href="#connect"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white py-1"
            >
              Connect
            </a>
          </nav>
          <div className="pt-2 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 text-xs font-semibold uppercase tracking-wider text-black bg-white rounded-full"
            >
              Book a call
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
