"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import {
  LuCheck,
  LuCopy,
  LuFileText,
  LuLinkedin,
  LuMail,
  LuMapPin,
  LuSend,
  LuPhone,
} from "react-icons/lu";
import { CONTACT_INFO } from "@/data/portfolioData";
import { SectionSvgHeader } from "./SectionSvgHeader";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState("Graduate Mining Engineer Role");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-stagger-anim", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.from(".contact-word-anim", {
        y: 10,
        opacity: 0,
        duration: 0.38,
        stagger: 0.016,
        delay: 0.25,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const messageWords = CONTACT_INFO.message.split(" ");

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center pt-18 pb-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionSvgHeader
          code="04 // Recruitment & Technical Reports"
          title={CONTACT_INFO.heading}
          icon={LuFileText}
          accent="cyan"
        />

        <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-[#0e141c]/95 via-[#0b1016]/95 to-[#080b0f]/95 p-6 sm:p-8 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.6)] relative overflow-hidden">
          <div className="hidden pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-500/12 blur-3xl" />
          <div className="hidden pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative //grid //grid-cols-1 //lg:grid-cols-12 gap-8 items-start">
            {/* Left Call-to-Action & Direct Details */}
            <div className="lg:col-span-6 space-y-5">
	    {/* <p className="text-base sm:text-lg leading-relaxed text-slate-200">
                {messageWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="contact-word-anim inline-block mr-[0.28em]"
                  >
                    {word}
                  </span>
                ))}
              </p> */}

              <div className="space-y-3 pt-1">
                <motion.div
                  //whileHover={{ x: 4 }}
                  className="contact-stagger-anim flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                      <LuMail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Email
                      </span>
                      <span className="block truncate text-sm sm:text-base font-medium text-white">
                        {CONTACT_INFO.email}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue("email", CONTACT_INFO.email)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-amber-400/50 hover:text-amber-300 cursor-pointer"
                  >
                    {copiedField === "email" ? (
                      <>
                        <LuCheck className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <LuCopy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </motion.div>

                <motion.div
                  // whileHover={{ x: 4 }}
                  className="contact-stagger-anim flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                      <LuPhone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Phone
                      </span>
                      <span className="block truncate text-sm sm:text-base font-medium text-white">
                        {CONTACT_INFO.phone}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue("linkedin", CONTACT_INFO.phone)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 cursor-pointer"
                  >
                    {copiedField === "linkedin" ? (
                      <>
                        <LuCheck className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <LuCopy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </motion.div>

		{/* <motion.div
                  whileHover={{ x: 4 }}
                  className="contact-stagger-anim flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <LuMapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Location
                      </span>
                      <span className="block text-sm sm:text-base font-medium text-white">
                        {CONTACT_INFO.location}{" "}
                        <span className="text-xs font-mono text-emerald-300">
                          ({CONTACT_INFO.locationNote})
                        </span>
                      </span>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    FIFO READY
                  </span>
                </motion.div> */}
              </div>
            </div>

            {/* Right Interactive Inquiry Form * /}
            <div className="contact-stagger-anim lg:col-span-6">
              <div className="rounded-3xl border border-white/10 bg-[#080b0f]/90 p-5 sm:p-6">
                <div className="mb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
                    Direct Dispatch // Request Technical Reports
                  </span>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-8 text-center space-y-4"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                      <LuCheck className="h-7 w-7" />
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Dispatch Prepared
                    </h3>
                    <p className="max-w-sm text-sm text-slate-400">
                      Thank you{senderName ? `, ${senderName}` : ""}. Connect your
                      mail handler or copy{" "}
                      <span className="font-mono text-amber-300">
                        {CONTACT_INFO.email}
                      </span>{" "}
                      to finalize sending.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSenderName("");
                        setSenderEmail("");
                        setMessage("");
                      }}
                      className="rounded-xl border border-white/12 bg-white/5 px-4 py-2 font-mono text-xs text-slate-200 hover:border-amber-400/50 cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <label className="block space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Your Name
                        </span>
                        <input
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Recruiter / Lead Engineer"
                          className="w-full rounded-xl border border-white/10 bg-white/4 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          Email Address
                        </span>
                        <input
                          type="email"
                          required
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-white/10 bg-white/4 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Inquiry Topic
                      </span>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#0d1218] px-3.5 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
                      >
                        <option>Graduate Mining Engineer Role</option>
                        <option>Summer Internship Opportunity</option>
                        <option>Request Full Technical Project Reports</option>
                        <option>General Engineering Discussion</option>
                      </select>
                    </label>

                    <label className="block space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Message
                      </span>
                      <textarea
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share details about the site, role, or technical report you would like to review..."
                        className="w-full rounded-xl border border-white/10 bg-white/4 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none resize-none"
                      />
                    </label>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-950 //shadow-[0_0_24px_rgba(245,158,11,0.28)] transition-colors hover:bg-amber-300 cursor-pointer"
                    >
                      <LuSend className="h-4 w-4" />
                      <span>Transmit Message</span>
                    </motion.button>
                  </form>
                )}
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
