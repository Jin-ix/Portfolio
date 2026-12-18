"use client";

import { useState } from "react";

/**
 * Contact form with client-side validation, error/success states,
 * and mailto: composition to Jinix's verified email address.
 */
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const sender = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !sender || !message) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setErrorMsg("");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${sender}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={onSubmit} className="glass rounded-2xl p-6 md:p-8" noValidate>
      <h2 className="font-display text-sm font-bold tracking-[0.25em] text-ember uppercase">
        Send a message
      </h2>
      <p className="mt-2 text-sm text-smoke">
        Composes an email to {email} in your mail client.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs tracking-wider text-smoke uppercase">Name</span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-sm text-ink transition-colors outline-none placeholder:text-smoke/70 focus:border-ember"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs tracking-wider text-smoke uppercase">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-sm text-ink transition-colors outline-none placeholder:text-smoke/70 focus:border-ember"
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs tracking-wider text-smoke uppercase">Message</span>
        <textarea
          name="message"
          rows={6}
          required
          className="w-full resize-y rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-sm text-ink transition-colors outline-none placeholder:text-smoke/70 focus:border-ember"
          placeholder="Role, research collaboration or project inquiry…"
        />
      </label>

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-peach/45 px-4 py-2.5 text-xs font-medium text-ink">
          {errorMsg}
        </p>
      )}
      {status === "sent" && (
        <p role="status" className="mt-4 rounded-xl bg-sage/45 px-4 py-2.5 text-xs font-medium text-ink">
          Your mail client has been opened with your draft to {email}.
        </p>
      )}

      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-ink px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-ink/85 cursor-pointer"
      >
        {status === "sent" ? "Email draft ready" : "Compose email"}
      </button>

      <p className="mt-4 text-center text-xs text-smoke">
        Prefer direct?{" "}
        <a href={`mailto:${email}`} className="text-ink underline underline-offset-2 hover:text-ember">
          {email}
        </a>
      </p>
    </form>
  );
}
