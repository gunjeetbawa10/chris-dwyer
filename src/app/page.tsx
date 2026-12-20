"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ChrisDwyerHome() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", session: "Actor Headshots" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ["start start", "end end"] });
  const sh = useSpring(hp, { stiffness: 95, damping: 26 });
  const fw = useTransform(sh, [0, 0.72], ["38vw", "100vw"]);
  const fh = useTransform(sh, [0, 0.72], ["58vh", "100vh"]);
  const sc = useTransform(sh, [0, 1], [1.22, 1]);
  const fade = useTransform(sh, [0, 0.4], [1, 0]);
  const capIn = useTransform(sh, [0.58, 0.85], [0, 1]);

  const scRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: scRef, offset: ["start end", "end start"] });
  const ss = useSpring(sp, { stiffness: 85, damping: 24 });
  const lx = useTransform(ss, [0.05, 0.52], [-250, 0]);
  const lr = useTransform(ss, [0.05, 0.52], [-11, 0]);
  const rx = useTransform(ss, [0.05, 0.52], [250, 0]);
  const rr = useTransform(ss, [0.05, 0.52], [11, 0]);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5F2]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.26em] text-white lg:px-12">
          <a href="#">Chris Dwyer</a>
          <a href="#book" className="underline underline-offset-4">Book London Studio</a>
        </div>
      </header>

      <section ref={heroRef} className="relative h-[240vh]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div style={{ opacity: fade }} className="pointer-events-none absolute top-24 z-20 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D6A85E]">LONDON · 18K+ FOLLOWERS · ACTOR &amp; EXECUTIVE PORTRAITS</p>
            <h1 className="font-serif mt-2 text-4xl sm:text-6xl">Chris Dwyer</h1>
          </motion.div>

          <motion.div style={{ width: fw, height: fh }} className="relative z-10 min-w-[300px] overflow-hidden bg-black shadow-2xl">
            <motion.img style={{ scale: sc }} src="/images/editorial.jpg" alt="London editorial portrait" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
            <motion.div style={{ opacity: capIn }} className="absolute right-8 bottom-12 left-8 lg:right-14 lg:left-14">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D6A85E]">SPOTLIGHT · CASTING · CORPORATE LONDON</p>
              <p className="font-serif mt-2 text-4xl sm:text-6xl">Portraits that stop a casting director cold.</p>
            </motion.div>
          </motion.div>

          <motion.p style={{ opacity: fade }} className="pointer-events-none absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-white/50">
            SCROLL TO EXPAND FRAME ↓
          </motion.p>
        </div>
      </section>

      <section ref={scRef} className="overflow-hidden border-y border-white/10 bg-[#111112] py-28 lg:py-40">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#D6A85E]">@CHRISDWYERPHOTO_ · @CDHEADSHOTS</p>
          <h2 className="font-serif mt-3 mb-14 text-4xl sm:text-6xl">Actor &amp; Executive Sessions</h2>
          <div className="grid gap-10 md:grid-cols-2">
            <motion.div style={{ x: lx, rotate: lr }} className="bg-[#090909] p-3 shadow-2xl">
              <img src="/images/hero.jpg" alt="Executive studio portrait London" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-white/55">01 / EXECUTIVE &amp; FOUNDER HEADSHOTS</p>
            </motion.div>
            <motion.div style={{ x: rx, rotate: rr }} className="bg-[#090909] p-3 shadow-2xl">
              <img src="/images/editorial.jpg" alt="Editorial actor portrait" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-white/55">02 / CASTING &amp; EDITORIAL PORTRAITURE</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="book" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#D6A85E]">CHRISDWYERP@GMAIL.COM · LONDON</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Book a London Session</h2>
          {sent ? (
            <p className="font-serif mt-8 border-t border-[#D6A85E] pt-6 text-2xl italic">Received, {form.name}. Chris will reply to {form.email} with studio slots.</p>
          ) : (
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
