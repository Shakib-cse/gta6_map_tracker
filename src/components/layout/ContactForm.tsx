"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Map Pin Correction / New Stash");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your name or handle.");
      return;
    }
    if (!email.includes("@") || email.trim().length < 5) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 15) {
      setError("Please enter a detailed message (at least 15 characters).");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-base font-bold text-white">
          Message Received by Editorial Desk
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
          Thank you for reaching out! Our cartography team reviews coordinate
          updates, bug reports, and partnership inquiries within 24–48 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-4 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold text-zinc-300"
          >
            Your Name or Gamer Handle *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., ViceRunner86"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-pink-500/50 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold text-zinc-300"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-pink-500/50 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="mb-1.5 block text-xs font-semibold text-zinc-300"
        >
          Inquiry Subject
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white focus:border-pink-500/50 focus:outline-none"
        >
          <option value="Map Pin Correction / New Stash">
            Map Pin Correction / New Stash Submission
          </option>
          <option value="Strategy Guide Feedback">
            Strategy Guide Feedback
          </option>
          <option value="Advertising & Sponsorship Inquiry">
            Advertising &amp; Sponsorship Inquiry
          </option>
          <option value="DMCA / Legal / Privacy Request">
            DMCA / Legal / Privacy Request
          </option>
          <option value="Technical Bug Report">Technical Bug Report</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold text-zinc-300"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Include map coordinates [y, x], pin ID, or detailed feedback..."
          className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs text-white placeholder:text-zinc-600 focus:border-pink-500/50 focus:outline-none"
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-pink-500/40 bg-pink-500/20 px-6 py-2.5 text-xs font-bold text-pink-200 transition-colors hover:bg-pink-500/30"
      >
        <Send className="h-3.5 w-3.5" />
        <span>Send Message</span>
      </button>
    </form>
  );
}
