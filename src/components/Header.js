"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header({ onStartAudit }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
  
    { name: "Reflection Pack", href: "#resources" },
    { name: "Meet Ruth", href: "#about" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-surface/80 backdrop-blur-md shadow-sm border-b border-surface-variant/30 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex items-center justify-between">
          <a href="#" className="flex flex-col">
            <span className="font-display-lg text-xl md:text-2xl text-primary tracking-tight font-semibold">
              Ruth Heron
            </span>
            <span className="font-label-sm text-[10px] uppercase tracking-[0.2em] text-accent-gold -mt-1">
              Leadership Reimagined
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-label-md text-sm text-on-surface-variant hover:text-accent-gold transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#join-event"
              className="border border-accent-gold text-accent-gold px-5 py-2.5 rounded-full font-label-md text-xs hover:bg-accent-gold hover:text-white transition-all shadow-sm hover:shadow-md"
            >
              Join Event
            </a>
            <button
              onClick={onStartAudit}
              className="bg-accent-gold text-white px-5 py-2.5 rounded-full font-label-md text-xs hover:bg-[#a6824a] transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              Take the WHO Audit
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-primary p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-surface border-b border-surface-variant/30 shadow-lg md:hidden overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-body-md text-base text-on-surface-variant hover:text-accent-gold block py-1"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#join-event"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full border border-accent-gold text-accent-gold py-3 rounded-full font-label-md text-sm hover:bg-accent-gold hover:text-white transition-colors text-center block"
              >
                Join Event
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onStartAudit();
                }}
                className="w-full bg-accent-gold text-white py-3 rounded-full font-label-md text-sm hover:bg-[#a6824a] transition-colors shadow-sm text-center"
              >
                Take the WHO Audit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
