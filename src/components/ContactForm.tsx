"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";

const SUBJECTS = ["Book Inquiry", "Media & Interviews", "Collaboration", "General Inquiry"];
type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full border-0 border-b border-steel/40 bg-transparent px-0 py-3 text-ivory placeholder:text-ivory/30 transition focus:border-ivory focus:outline-none";

export function ContactForm() {
  const params = useSearchParams();
  const initial = params.get("subject") ?? "";
  const [subject, setSubject] = useState("");
  useEffect(() => { if (SUBJECTS.includes(initial)) setSubject(initial); }, [initial]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const started = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, subject, elapsed: Date.now() - started.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("success");
      form.reset();
      setSubject("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
        <CheckCircle2 size={52} className="text-steel" strokeWidth={1.3} />
        <h3 className="mt-6 text-2xl font-semibold">Message sent</h3>
        <p className="mt-3 max-w-sm text-ivory/70">Thank you for reaching out. Michael will get back to you as soon as possible.</p>
        <button onClick={() => setStatus("idle")} className="btn btn-ghost mt-8">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-9">
      <fieldset>
        <legend className="eyebrow mb-4">What is this about?</legend>
        <div className="flex flex-wrap gap-3">
          {SUBJECTS.map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="subject-choice" value={s} checked={subject === s} onChange={() => setSubject(s)} required className="peer sr-only" />
              <span className="block border border-steel/40 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ivory/70 transition peer-checked:border-ivory peer-checked:bg-ivory peer-checked:text-midnight peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-steel hover:border-steel">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-9 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-1 block">Full Name</span>
          <input name="name" required maxLength={120} autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="eyebrow mb-1 block">Email Address</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder="you@example.com" />
        </label>
      </div>
      <label className="block">
        <span className="eyebrow mb-1 block">Your Message</span>
        <textarea name="message" required minLength={10} maxLength={5000} rows={5} className={`${field} resize-none`} placeholder="How can Michael help?" />
      </label>
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {status === "error" && (
        <p role="alert" className="flex items-start gap-3 border border-red-300/40 bg-red-900/20 p-4 text-sm text-red-100">
          <AlertCircle size={18} className="mt-0.5 shrink-0" /> {error} Please try again in a moment.
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn btn-solid disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Submit Message"} <Send size={15} />
      </button>
    </form>
  );
}
