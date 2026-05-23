"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import WhoAuditModal from "../components/WhoAuditModal";
import ResourceForm from "../components/ResourceForm";
import Header from "../components/Header";

export default function Home() {
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [isJoining, setIsJoining] = useState(false);

  const handleStartAudit = () => {
    setIsAuditOpen(true);
  };

  const handleJoinSession = async () => {
    setIsJoining(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch {
      setIsJoining(false);
    }
  };

  // Shared scroll animations
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    },
    viewport: { once: true, margin: "-100px" }
  };

  const staggerItem = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 }
  };

  return (
    <>
      <Header onStartAudit={handleStartAudit} />
      {/* Hero Section */}
      <header className="relative pt-24  overflow-hidden bg-background">
        {/* Abstract Watercolor Accents */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            x: [0, 10, 0],
            y: [0, -10, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 right-0 w-full h-full md:w-1/2 watercolor-accent-blue -z-10 translate-x-1/4 -translate-y-1/4 rounded-full blur-3xl opacity-60 pointer-events-none"
        />
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            x: [0, -15, 0],
            y: [0, 15, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-0 left-0 w-full h-full md:w-1/2 watercolor-accent-gold -z-10 -translate-x-1/4 translate-y-1/4 rounded-full blur-3xl opacity-40 pointer-events-none"
        />

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 flex flex-col md:flex-row items-center gap-16">
          {/* Hero Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center md:text-left space-y-5"
          >
            <h1 className="font-display-lg-mobile md:font-display-lg text-4xl md:text-6xl text-primary leading-tight font-bold">
              Lead Without <br />
              <motion.span 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-accent-gold italic block mt-2"
              >
                Losing Yourself
              </motion.span>
            </h1>
            <p className="font-body-lg text-lg text-on-surface-variant max-w-xl mx-auto md:mx-0 leading-relaxed">
             Helping leaders reconnect with who they are beyond performance, pressure, responsibility, and expectation so they can lead effectively and sustainably without becoming disconnected from themselves.
            </p>
            <div className="font-body-md text-sm text-on-surface-variant max-w-xl mx-auto md:mx-0 space-y-2">
              <p className="font-semibold text-primary text-xs uppercase tracking-wider">For leaders who want to:</p>
              <ul className="space-y-1.5">
                {[
                  "Reconnect to identity",
                  "Lead sustainably",
                  "Stop over-performing",
                  "Strengthen boundaries",
                  "Lead from authenticity rather than pressure",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-center md:items-start gap-3 pt-2 pb-0">
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 w-full">
                <button
                  onClick={handleStartAudit}
                  className="w-full sm:w-auto inline-flex items-center justify-center py-4 px-8 bg-[#C19A5B] text-white font-label-md text-sm hover:bg-[#a6824a] transition-all shadow-md hover:shadow-lg rounded-full cursor-pointer whitespace-nowrap"
                >
                  Take the WHO Audit
                </button>
                <a
                  href="#resources"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-surface glass-panel text-primary font-label-md text-sm hover:bg-surface-variant transition-colors border !border-[#C19A5B] rounded-full text-center whitespace-nowrap"
                >
                  Join the Monthly Experience
                </a>
              </div>
              <a
                href="#resources"
                className="inline-flex items-center gap-2 text-[#C19A5B] font-label-md text-sm hover:underline"
              >
                Download Reflection Pack
                <span className="material-symbols-outlined text-sm">
                  download
                </span>
              </a>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center items-center"
          >
            <div className="relative rounded-full overflow-hidden shadow-2xl ring-4 ring-[#C19A5B]/50 border-4 border-white w-80 h-80 md:w-96 md:h-96">
              <Image
                src="/images/ruth2.png"
                alt="Ruth Heron Portrait"
                fill
                priority
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </header>

      {/* Quote Section */}
      <motion.section
        {...fadeInUp}
        className="bg-[#f5f0e8] relative py-12 border-b border-surface-container/30"
      >
        {/* Wave mask at top */}
        <div className="absolute top-0 left-0 w-full pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="w-full block h-12 md:h-20">
            <path
              d="M0,0 C180,80 360,0 540,48 C720,80 900,16 1080,48 C1260,80 1350,24 1440,40 L1440,0 Z"
              fill="#fbf9f8"
            />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop text-center mt-12">
          <h2 className="font-headline-lg text-2xl md:text-4xl text-[#C19A5B] leading-relaxed font-medium">
            Many leaders spend years developing their role… while slowly becoming{" "}
            <i className="italic font-light text-primary">disconnected</i> from themselves underneath it.
          </h2>
          <div className="mt-8 space-y-2">
            <p className="font-body-lg text-xs uppercase tracking-widest text-on-surface-variant max-w-2xl mx-auto font-semibold">
              Sustainable leadership is not just about managing workload.
            </p>
            <p className="font-body-lg text-lg text-primary font-medium max-w-2xl mx-auto">
              It is about protecting identity.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Framework Section (WHO vs DO) */}
      <section className="py-24 relative bg-surface" id="framework">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <motion.div 
            {...fadeInUp}
            className="flex justify-center mb-16"
          >
            <div className="relative group overflow-hidden rounded-2xl shadow-xl border border-surface-variant/40">
              <Image
                src="/images/Visual 1 for A4 or A5 Printing.png"
                alt="WHO-HOW-DO Leadership Framework"
                width={1000}
                height={562}
                className="w-full max-w-[1000px] h-auto transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
          </motion.div>

          <motion.div 
            {...fadeInUp}
            className="text-center mt-12"
          >
            <div className="max-w-3xl mx-auto space-y-5">
              <h3 className="font-headline-md text-2xl md:text-3xl text-primary font-semibold">
                Your WHO should inform your DO.
              </h3>
              <p className="font-body-lg text-base md:text-lg text-on-surface-variant leading-relaxed">
                When leadership becomes disconnected from identity, it turns into exhaustion instead of impact. But when leaders reconnect to WHO they are, they gain deep confidence, make balanced decisions, and build healthier organizational cultures.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHO Audit Callout Section */}
      <section className="py-24 relative overflow-hidden bg-surface-container-low/50" id="audit">
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] watercolor-accent-blue rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] watercolor-accent-gold rounded-full blur-[100px]" />
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 flex flex-col text-center items-center">
          <motion.div 
            {...fadeInUp}
            className="max-w-2xl"
          >
            <span className="font-label-sm text-xs text-[#C19A5B] uppercase tracking-[0.2em] font-semibold block mb-4">
              Diagnostic Reflection
            </span>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-primary mb-6 leading-tight font-bold">
              Are you leading from identity... <br />or performance?
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant mb-8 leading-relaxed">
              This short diagnostic audit takes 3 minutes and helps you identify how closely your professional activities align with your core values.
            </p>

            <div className="bg-white/80 backdrop-blur border border-surface-container/60 rounded-3xl p-8 mb-10 text-left shadow-sm max-w-lg mx-auto">
              <h4 className="font-label-md text-sm text-primary uppercase font-bold tracking-wider mb-4">
                What we will explore:
              </h4>
              <ul className="space-y-3 font-body-md text-sm text-on-surface-variant">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-accent-gold text-sm mt-0.5">check</span>
                  Degrees of self-worth tied directly to achievement
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-accent-gold text-sm mt-0.5">check</span>
                  Signs of executive role over-identification
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-accent-gold text-sm mt-0.5">check</span>
                  Personal alignment with core professional values
                </li>
              </ul>
              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-surface-container text-[#C19A5B]">
                <span className="material-symbols-outlined text-lg">timer</span>
                <span className="font-label-sm text-xs uppercase tracking-wider font-semibold">
                  Completion time: 2–3 minutes
                </span>
              </div>
            </div>

            <button
              onClick={handleStartAudit}
              className="bg-[#C19A5B] text-white px-10 py-5 rounded-full font-label-md text-sm hover:bg-[#a6824a] transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
              Start the WHO Audit
            </button>
          </motion.div>
        </div>
      </section>

      {/* Free Resource & Event Section */}
      <section className="py-24 bg-surface relative" id="resources">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column: Resource Form */}
            <motion.div 
              {...fadeInUp}
              className="flex justify-center lg:justify-end"
            >
              <ResourceForm />
            </motion.div>

            {/* Right Column: Monthly Event Card */}
            <motion.div {...fadeInUp}>
              <div className="bg-white rounded-3xl p-8 md:p-10 space-y-7 shadow-sm border-l-4 border-accent-gold border border-outline-variant/20">
                {/* Host row */}
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/Avatar - Ruth Heron.png"
                    alt="Ruth Heron"
                    width={48}
                    height={48}
                    className="rounded-full border-2 border-accent-gold/40 object-cover"
                  />
                  <div>
                    <p className="text-[10px] text-accent-gold uppercase tracking-widest font-semibold">Hosted by</p>
                    <p className="text-primary text-sm font-semibold">Ruth Heron</p>
                  </div>
                  <span className="ml-auto text-[10px] font-semibold text-accent-gold uppercase tracking-[0.15em] border border-accent-gold/40 rounded-full px-3 py-1">
                    Monthly Event
                  </span>
                </div>

                {/* Headline */}
                <div className="space-y-1">
                  <h2 className="font-display-lg-mobile text-2xl md:text-3xl text-primary font-bold leading-snug">
                    Monthly Leadership Reflection Experience
                  </h2>
                  <p className="text-accent-gold italic font-body-lg text-base">
                    Lead Without Losing Yourself
                  </p>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <p className="font-body-md text-sm text-on-surface-variant">
                    A reflective leadership experience designed to help leaders:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Reconnect with identity",
                      "Reflect intentionally",
                      "Strengthen sustainable leadership practices",
                      "Lead authentically without losing themselves",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-on-surface-variant font-body-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-gold flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price + delivery */}
                <div className="flex items-end justify-between border-t border-outline-variant/20 pt-6">
                  <div>
                    <p className="text-on-surface-variant/60 text-[10px] uppercase tracking-wider mb-0.5">Investment</p>
                    <p className="text-primary font-bold text-2xl">£27 <span className="text-sm font-normal text-on-surface-variant/50">/ session</span></p>
                  </div>
                  <div className="text-right">
                    <p className="text-on-surface-variant/60 text-[10px] uppercase tracking-wider mb-0.5">Format</p>
                    <p className="text-on-surface-variant text-xs font-semibold">Delivered Monthly Online</p>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={handleJoinSession}
                  disabled={isJoining}
                  className="w-full bg-accent-gold text-white py-4 rounded-xl font-label-md text-sm hover:bg-[#a6824a] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <span className="material-symbols-outlined text-sm">calendar_month</span>
                  {isJoining ? "Redirecting…" : "Join the Next Session"}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Ruth Heron */}
      <section className="py-24 bg-surface-container-low/40 relative border-t border-surface-container/20" id="about">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            {...fadeInUp}
            className="relative flex justify-center order-2 lg:order-1"
          >
            {/* Background Shape */}
            <div className="absolute inset-0 bg-[#2C3E50]/5 organic-shape scale-105 -z-10 transform translate-x-4 translate-y-4" />
            <Image
              src="/images/ruth1.png"
              alt="Meet Ruth Heron"
              width={400}
              height={400}
              className="w-full max-w-sm rounded-3xl shadow-xl border border-surface-variant/40 relative z-10"
            />
          </motion.div>

          <motion.div 
            {...fadeInUp}
            className="space-y-6 order-1 lg:order-2"
          >
            <span className="font-label-sm text-xs text-[#C19A5B] uppercase tracking-[0.2em] font-semibold block">
              About
            </span>
            <h2 className="font-display-lg-mobile md:font-display-lg text-4xl text-primary font-bold">
              Meet Ruth Heron
            </h2>
            <div className="space-y-5 font-body-lg text-base md:text-lg text-on-surface-variant leading-relaxed">
              <p>
                Ruth Heron is an executive coach, learning and organisational development specialist, and leadership facilitator with over 30 years’ experience supporting leaders across healthcare, regulation, public sector, and leadership development environments.
              </p>
              <p>
                Her work focuses on helping leaders and mid-career professionals reconnect with identity, purpose, and authentic leadership, enabling them to lead effectively and sustainably without losing themselves beneath performance, pressure, and expectation.
              </p>
              <p className="italic">
                Ruth is known for creating reflective, psychologically safe spaces that combine deep coaching insights with practical, step-by-step leadership transformation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface relative" id="testimonials">
        <div className="mx-auto px-margin-mobile md:px-margin-desktop max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-[#C19A5B] uppercase tracking-[0.2em] block font-label-sm text-xs font-semibold">
              TESTIMONIALS
            </span>
        
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Testimonial 1 */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl shadow-sm hover:shadow-md border border-zinc-100 bg-white px-6 py-5 flex flex-col justify-between"
            >
              <p className="italic text-xs leading-relaxed text-zinc-600 mb-4">
                &quot;Ruth Heron is not just a coach; she is a pillar of support and compassion. My journey with her has been nothing short of amazing. One of the standout qualities that sets her apart is her impeccable timing. It&apos;s as if she possesses a sixth sense when it comes to understanding exactly when and how to offer guidance and encouragement. Her ability to tune in to my needs and provide the right insights at the right moments has been nothing short of transformative.&quot;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-zinc-100">
                <div className="w-8 h-8 rounded-full bg-accent-gold/10 text-accent-gold flex items-center justify-center font-bold text-xs">
                  UP
                </div>
                <div>
                  <div className="font-bold text-xs text-zinc-900">Uma Panch</div>
                  <div className="text-zinc-400 text-[10px] uppercase tracking-wider">Mindset Coach</div>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl shadow-sm hover:shadow-md border border-zinc-100 bg-white px-6 py-5 flex flex-col justify-between"
            >
              <p className="italic text-xs leading-relaxed text-zinc-600 mb-4">
                "Ruth is simply fantastic, incredibly perceptive and intuitive, and she has helped me enormously. Before I met Ruth, I was struggling to find a path forward professionally and was constantly getting in my own way. Ruth created a safe yet challenging space, and I have been able to find a way to walk forward with strength and power in my stride. As a former Chief Operating Officer myself, I have coached many people professionally, and I must say that Ruth is another level of fantastic."
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-zinc-100">
                <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs">
                  LF
                </div>
                <div>
                  <div className="font-bold text-xs text-zinc-900">Laura Flynn</div>
                  <div className="text-zinc-400 text-[10px] uppercase tracking-wider">Consultant</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center bg-surface-container-high relative overflow-hidden border-t border-surface-container/20">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] watercolor-accent-gold rounded-full blur-[120px]" />
        </div>
        <div className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop relative z-10 space-y-8">
          <motion.div {...fadeInUp} className="space-y-4">
            <h2 className="font-display-lg text-3xl md:text-5xl text-primary font-bold leading-tight">
              Who are you <br />
              <span className="italic text-[#C19A5B]">beyond your role?</span>
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-lg mx-auto">
              Leadership should not cost you yourself. Take the first step to align your identity with your impact.
            </p>
          </motion.div>

          <motion.div 
            {...fadeInUp}
            className="flex flex-col items-center gap-6"
          >
            <button
              onClick={handleStartAudit}
              className="bg-[#C19A5B] text-white px-10 py-5 rounded-full font-label-md text-sm hover:bg-[#a6824a] transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
              Take the WHO Audit Now
            </button>
            <div className="space-y-2 max-w-md">
              <p className="text-xs text-on-surface-variant font-medium">
                Are You Leading From Identity… or Performance?
              </p>
              <p className="text-[10px] font-label-sm text-on-surface-variant/70 italic uppercase tracking-wider">
                Disclaimer: This audit is a reflection tool and not a formal assessment.
              </p>
            </div>
          </motion.div>
        </div>
      </section>


      {/* WHO Audit Modal */}
      <AnimatePresence>
        {isAuditOpen && (
          <WhoAuditModal isOpen={isAuditOpen} onClose={() => setIsAuditOpen(false)} />
        )}
      </AnimatePresence>

    </>
  );
}
