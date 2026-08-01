"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CaseStudies from "@/components/CaseStudies";
import Services from "@/components/Services";
import GlobalStudios from "@/components/GlobalStudios";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Header onOpenBooking={() => setBookingOpen(true)} />
      <Hero />
      <CaseStudies />
      <Services />
      <GlobalStudios />
      <Connect onOpenBooking={() => setBookingOpen(true)} />
      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}
