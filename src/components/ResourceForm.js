"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function ResourceForm() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [status, setStatus] = useState("idle"); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setStatus("submitting");

    setTimeout(() => {
      setStatus("success");
      
      // Programmatically trigger download of the local file
      const link = document.createElement("a");
      link.href = "/images/Separate Your WHO from Your Do - Workbook.pdf";
      link.download = "Ruth_Heron_Reflection_Pack.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-3xl shadow-[0_10px_50px_rgba(0,0,0,0.05)] max-w-lg w-full border border-surface-container/60 relative overflow-hidden">
      {/* Workbook preview */}
      <div className="relative w-full h-48 bg-surface-container-low overflow-hidden">
        <Image
          src="/images/Visual 1 for A4 or A5 Printing.png"
          alt="WHO-Led Leadership Reflection Workbook"
          fill
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/60" />
        <span className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-widest text-primary/60">
          Free Reflection Workbook
        </span>
      </div>

      <div className="p-6 md:p-10">
      <AnimatePresence mode="wait">
        {status !== "success" ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <h3 className="font-display-lg-mobile text-2xl text-primary leading-tight font-semibold">
            Receive the WHO-Led Leadership Reflection Pack
            </h3>

            <div className="space-y-4">
              <p className="font-label-sm text-on-surface uppercase tracking-wider text-xs font-semibold">
                INCLUDES:
              </p>
              <ul className="list-disc list-outside ml-5 space-y-2 font-body-md text-on-surface-variant text-sm">
                <li>reflection workbook</li>
                <li>leadership reset prompts</li>
                <li>WHO reflection exercises</li>
                <li>sustainable leadership insights</li>
                <li>monthly event invitations</li>
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 pt-4">
              <div>
                <input
                  required
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-outline-variant rounded-lg px-4 py-3 placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-[#C19A5B] focus:border-[#C19A5B] transition-all font-body-md text-sm text-on-surface"
                />
              </div>
              <div>
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-outline-variant rounded-lg px-4 py-3 placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-[#C19A5B] focus:border-[#C19A5B] transition-all font-body-md text-sm text-on-surface"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-[#C19A5B] text-white py-3.5 rounded-lg font-label-md text-sm hover:opacity-90 transition-opacity mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {status === "submitting" ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Preparing Reflection Pack...
                  </>
                ) : (
                  <>
                    
                    Yes, Send It to Me
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-6 space-y-4"
          >
            <div className="w-16 h-16 bg-[#5a7d83]/10 text-[#5a7d83] rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl">cloud_download</span>
            </div>
            <h3 className="font-headline-md text-2xl text-primary font-medium">
              Thank You, {formData.name}!
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant max-w-sm mx-auto">
              Your download has started automatically. If it didn&apos;t, please click the button below to retrieve the PDF.
            </p>
            <div className="pt-4 flex flex-col gap-3">
              <a
                href="/images/Separate Your WHO from Your Do - Workbook.pdf"
                download="Ruth_Heron_Reflection_Pack.pdf"
                className="w-full bg-[#5a7d83] text-white py-3 rounded-lg font-label-md text-sm hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                Download Workbook
              </a>
              <button
                onClick={() => setStatus("idle")}
                className="text-sm font-label-md text-on-surface-variant hover:text-primary transition-colors hover:underline"
              >
                Request another copy
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
