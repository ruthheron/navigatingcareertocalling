"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUESTIONS = [
  { id: 1,  text: "I feel connected to who I am beyond my job title.", reverse: false },
  { id: 2,  text: "My self-worth is not dependent on performance or achievement.", reverse: false },
  { id: 3,  text: "I can separate my identity from my leadership role.", reverse: false },
  { id: 4,  text: "I lead from my values rather than external validation.", reverse: false },
  { id: 5,  text: "I often feel pressured to constantly prove myself.", reverse: true },
  { id: 6,  text: "I protect boundaries that support my wellbeing and sustainability.", reverse: false },
  { id: 7,  text: "I know what genuinely matters to me as a leader.", reverse: false },
  { id: 8,  text: "I sometimes lose myself in responsibility and expectation.", reverse: true },
  { id: 9,  text: "I feel aligned between who I am and how I lead.", reverse: false },
  { id: 10, text: "I give myself permission to lead authentically rather than perform constantly.", reverse: false },
];

function getDiagnosis(score) {
  if (score <= 27) {
    return {
      title: "The Performing Leader",
      description: "You may be leading primarily from your DO. You are capable, committed, and responsible — but leadership may have become heavily connected to performance, pressure, or proving yourself.",
      reflection: "What would change if you led more from identity than expectation?",
    };
  } else if (score <= 39) {
    return {
      title: "The Transitioning Leader",
      description: "You are becoming more aware of the difference between WHO you are and what you do. You may already be questioning leadership patterns that no longer feel sustainable, and you are beginning to reconnect with your values, boundaries, and authentic leadership presence.",
      reflection: "What parts of yourself need more protection and attention?",
    };
  } else {
    return {
      title: "The WHO-Led Leader",
      description: "You are leading from a grounded sense of identity. You understand that sustainable leadership requires self-awareness, alignment, and authenticity — not just achievement.",
      reflection: "How can you continue protecting the leadership practices that keep you grounded?",
    };
  }
}

const slideVariants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.2 } },
};

export default function WhoAuditModal({ isOpen, onClose }) {
  const [phase, setPhase] = useState("intro"); // intro | questions | results
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [paymentError, setPaymentError] = useState("");
  const [auditForm, setAuditForm] = useState({ name: "", email: "" });
  const [auditFormStatus, setAuditFormStatus] = useState("idle"); // idle | submitting

  if (!isOpen) return null;

  const handleSelectScore = (value) => {
    const score = QUESTIONS[currentQuestion].reverse ? 6 - value : value;
    const updatedAnswers = [...answers, score];
    setAnswers(updatedAnswers);
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setPhase("results");
    }
  };

  const handleBack = () => {
    if (phase === "questions" && currentQuestion === 0) {
      setPhase("intro");
      setAnswers([]);
    } else if (phase === "questions") {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  const handleReset = () => {
    setPhase("intro");
    setCurrentQuestion(0);
    setAnswers([]);
    setPaymentError("");
    setAuditForm({ name: "", email: "" });
    setAuditFormStatus("idle");
  };

const totalScore = answers.reduce((sum, s) => sum + s, 0);
  const diagnosis = getDiagnosis(totalScore);

  const progressPct =
    phase === "intro" ? 0
    : phase === "questions" ? (currentQuestion / QUESTIONS.length) * 100
    : 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#03100d]/40 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-surface-container/60 z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-surface-container flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#cb847b]">analytics</span>
            <span className="font-label-md text-sm font-semibold tracking-wider uppercase text-primary">
          THE WHO AUDIT
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Progress Bar */}
        {phase !== "intro" && (
          <div className="h-1 bg-surface-container w-full">
            <motion.div
              className="h-full bg-accent-gold"
              initial={{ width: "0%" }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-10">
          <AnimatePresence mode="wait">

            {/* Intro */}
            {phase === "intro" && (
              <motion.div
                key="intro"
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6 text-center"
              >
                <div className="space-y-3">
                  <span className="font-label-sm text-xs text-[#cb847b] uppercase tracking-[0.2em] font-semibold">
                    THE WHO AUDIT
                  </span>
                  <h3 className="font-headline-lg text-2xl md:text-3xl text-primary font-bold leading-snug">
                    Are You Leading From Identity… or Performance?
                  </h3>
                  <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-md mx-auto">
                    A quick reflective leadership diagnostic designed to help you reconnect with who you are beyond your role.
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[#cb847b] text-base">quiz</span>
                  <span>10 questions · Scale of 1–5</span>
                </div>
                <button
                  onClick={() => setPhase("questions")}
                  className="bg-[#c28b4e] text-white py-4 px-10 rounded-xl font-label-md text-sm hover:bg-[#a6763e] transition-all shadow-md inline-flex items-center gap-2 mt-2 cursor-pointer"
                >
                  Take the WHO Audit
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </motion.div>
            )}

            {/* Questions */}
            {phase === "questions" && (
              <motion.div
                key={`q-${currentQuestion}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-8"
              >
                <div className="space-y-1">
                  <span className="font-label-sm text-xs text-[#cb847b] uppercase tracking-widest font-semibold">
                    Question {currentQuestion + 1} of {QUESTIONS.length}
                  </span>
                  <h3 className="font-headline-md text-xl md:text-2xl text-primary font-medium leading-snug pt-1">
                    {QUESTIONS[currentQuestion].text}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] text-on-surface-variant/60 uppercase tracking-wider font-label-sm px-1">
                    <span>Strongly Disagree</span>
                    <span>Strongly Agree</span>
                  </div>
                  <div className="flex gap-2 md:gap-3">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        onClick={() => handleSelectScore(val)}
                        className="flex-1 py-5 flex items-center justify-center rounded-2xl border border-outline-variant/30 hover:border-accent-gold hover:bg-accent-gold/5 transition-all group cursor-pointer"
                      >
                        <span className="text-lg md:text-xl font-semibold text-on-surface-variant group-hover:text-[#cb847b] transition-colors">
                          {val}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary text-sm font-label-md transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  {currentQuestion === 0 ? "Back to intro" : "Back to previous question"}
                </button>
              </motion.div>
            )}


            {/* Results */}
            {phase === "results" && (
              <motion.div
                key="results"
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <span className="font-label-sm text-xs text-[#cb847b] uppercase tracking-[0.2em] font-semibold">
                    Your WHO Audit Result
                  </span>
                  <h3 className="font-headline-lg text-2xl md:text-3xl text-primary font-bold">
                    {diagnosis.title}
                  </h3>
                </div>

                <div className="bg-surface-container-low/60 border border-outline-variant/20 rounded-2xl p-6 space-y-4">
                  <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
                    {diagnosis.description}
                  </p>
                  <div className="border-t border-outline-variant/20 pt-4 space-y-2">
                    <h4 className="font-label-md text-xs font-semibold text-[#cb847b] uppercase tracking-wider">
                      Reflection:
                    </h4>
                    <p className="font-body-md text-sm md:text-base text-primary leading-relaxed italic">
                      {diagnosis.reflection}
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <div className="border border-accent-gold/40 bg-accent-gold/5 rounded-2xl p-8 space-y-4 text-center">
                  <p className="font-label-sm text-xs text-on-surface-variant/70 uppercase tracking-wider">
                    If this audit resonated with you
                  </p>
                  <h4 className=" text-lg md:text-xl text-primary font-semibold leading-snug">
                    Join our next Leadership Reflection Experience - Lead Without Losing Yourself 
                  </h4>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed max-w-lg mx-auto">
               For leaders who want to reconnect with identity,
purpose, and sustainable leadership without losing themselves underneath performance and
pressure.
                  </p>
                  {auditFormStatus === "success" ? (
                    <div className="text-center py-2 space-y-3">
                      <span className="material-symbols-outlined text-3xl text-[#5a7d83]">check_circle</span>
                      <p className="font-body-md text-sm text-on-surface-variant">
                        You&apos;re registered for the Leadership Reflection Experience. The event link has been emailed to you — or use the button below to join the next session.
                      </p>
                      <div className="flex flex-col items-center gap-3">
                        <a
                          href="https://calendar.app.google/QeM7fF7LtEeVZ3iE9"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#c28b4e] text-white py-3 px-6 rounded-xl font-label-md text-sm hover:bg-[#a6763e] transition-all shadow-md"
                        >
                          <span className="material-symbols-outlined text-sm">calendar_month</span>
                          Event Link
                        </a>
                        <a
                          href="/images/Separate Your WHO from Your Do - Workbook.pdf"
                          download="Separate Your WHO from Your Do - Workbook.pdf"
                          className="inline-flex items-center gap-1.5 text-[#c28b4e] font-label-md text-sm hover:underline"
                        >
                          <span className="material-symbols-outlined text-sm">download</span>
                          Download Reflection Workbook
                        </a>
                      </div>
                    </div>
                  ) : (
                  <>
                  <p className="font-body-md text-sm text-on-surface-variant">
                    Enter your details to join — you&apos;ll also receive my <span className="font-semibold text-primary">free reflection workbook</span>.
                  </p>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!auditForm.name || !auditForm.email) return;
                      setAuditFormStatus("submitting");
                      setPaymentError("");
                      fetch("/api/subscribe", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ name: auditForm.name, email: auditForm.email }),
                      }).catch(console.error);
                      // STRIPE: re-enable to add paywall
                      // const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: auditForm.name, email: auditForm.email }) });
                      // const data = await res.json();
                      // if (!res.ok || !data.url) throw new Error(data.error || "Could not start checkout.");
                      // window.location.href = data.url;
                      try {
                        await fetch("/api/register", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ name: auditForm.name, email: auditForm.email }),
                        });
                      } catch {
                        // non-fatal
                      }
                      setAuditFormStatus("success");
                    }}
                    className="space-y-3 text-left"
                  >
                    <input
                      required
                      type="text"
                      placeholder="Name"
                      value={auditForm.name}
                      onChange={(e) => setAuditForm({ ...auditForm, name: e.target.value })}
                      className="w-full bg-white border border-outline-variant rounded-lg px-4 py-3 placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-[#cb847b] focus:border-[#c28b4e] transition-all font-body-md text-sm text-on-surface"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email"
                      value={auditForm.email}
                      onChange={(e) => setAuditForm({ ...auditForm, email: e.target.value })}
                      className="w-full bg-white border border-outline-variant rounded-lg px-4 py-3 placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-[#cb847b] focus:border-[#c28b4e] transition-all font-body-md text-sm text-on-surface"
                    />
                    <button
                      type="submit"
                      disabled={auditFormStatus === "submitting"}
                      className="w-full flex items-center justify-center gap-2 bg-[#c28b4e] text-white py-4 px-8 rounded-2xl font-label-md text-base hover:bg-[#a6763e] transition-all shadow-md disabled:opacity-60 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">calendar_month</span>
                      {auditFormStatus === "submitting" ? "Registering…" : "Join the Next Session"}
                    </button>
                    {paymentError && (
                      <p className="text-xs text-red-500 text-center">{paymentError}</p>
                    )}
                  </form>
                  </>
                  )}

                    <a
                  href="https://calendly.com/rdheron2013/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#c28b4e] text-white py-3.5 rounded-xl font-label-md text-sm hover:bg-[#a6763e] transition-all shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">event</span>
                  Schedule a FREE Consultation
                </a>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full text-center text-on-surface-variant hover:text-primary text-sm font-label-md transition-colors py-2"
                >
                  Retake the Audit
                </button>

              
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
