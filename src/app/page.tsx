"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ChrisDwyerCastingStudio() {
  const [grade, setGrade] = useState<"tungsten" | "bw">("tungsten");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", type: "Spotlight Actor Headshots" });

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5F2] selection:bg-[#D6A85E] selection:text-[#090909]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.26em] lg:px-12">
          <a href="#">Chris Dwyer</a>
          <div className="flex items-center gap-4">
            <button onClick={() => setGrade(grade === "tungsten" ? "bw" : "tungsten")} className="border border-white/20 px-3.5 py-1.5 text-[10px] hover:border-[#D6A85E] hover:text-[#D6A85E]">
              MODE: {grade === "tungsten" ? "TUNGSTEN COLOUR" : "CASTING B&W"}
            </button>
            <a href="#book" className="text-[#D6A85E] underline underline-offset-4">Book London</a>
          </div>
        </div>
      </header>

      {/* Interactive Split Casting Hover Comparison (Unique to Chris Dwyer!) */}
      <section className="grid min-h-[85vh] lg:grid-cols-2">
        <div className="group relative overflow-hidden border-b border-white/10 lg:border-r lg:border-b-0">
          <img
            src="/images/editorial.jpg"
            alt="London Actor Casting Portrait"
            className={`h-full min-h-[52vh] w-full object-cover transition duration-700 group-hover:scale-105 ${grade === "bw" ? "grayscale contrast-125" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          <div className="absolute right-8 bottom-10 left-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D6A85E]">01 / @CDHEADSHOTS</p>
            <h1 className="font-serif mt-2 text-4xl sm:text-5xl">Actor &amp; Spotlight Headshots</h1>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/70">
              Cinematic depth, natural eyes, and 4 distinct casting looks tailored to drama, film, and West End briefs.
            </p>
          </div>
        </div>

        <div className="group relative overflow-hidden">
          <img
            src="/images/hero.jpg"
            alt="London Executive & Founder Portrait"
            className={`h-full min-h-[52vh] w-full object-cover transition duration-700 group-hover:scale-105 ${grade === "bw" ? "grayscale contrast-125" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          <div className="absolute right-8 bottom-10 left-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D6A85E]">02 / @CHRISDWYERPHOTO_ (18K+)</p>
            <h2 className="font-serif mt-2 text-4xl sm:text-5xl">Executive &amp; Editorial Portraits</h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/70">
              Press-ready portraits for London founders, authors, musicians, and creative directors — never stiff corporate stock.
            </p>
          </div>
        </div>
      </section>

      <section id="book" className="border-t border-white/10 py-24">
        <div className="mx-auto max-w-3xl px-6">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-[10px] uppercase tracking-[0.28em] text-[#D6A85E]">
            CHRISDWYERP@GMAIL.COM · LONDON STUDIO
          </motion.p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Book a London Session</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#D6A85E] pt-6 text-2xl italic">Received, {form.name}. Chris will reply to {form.email} with upcoming London studio slots.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#D6A85E]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none focus:border-[#D6A85E]" />
              <button type="submit" className="w-fit border border-[#D6A85E] bg-[#D6A85E] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#090909] transition hover:bg-transparent hover:text-[#D6A85E]">Request Dates</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
