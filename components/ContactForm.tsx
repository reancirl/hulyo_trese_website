"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      eventType: String(form.get("eventType") ?? ""),
      eventDate: String(form.get("eventDate") ?? ""),
      message: String(form.get("message") ?? ""),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Failed");
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="relative overflow-hidden rounded-sm border border-verde/40 bg-bone p-10 text-ink shadow-gilded-sm">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-verde to-transparent"
        />
        <p className="text-[10px] uppercase tracking-wider3 text-verde-deep">
          Message sent
        </p>
        <h3 className="mt-3 font-display text-3xl font-light">
          Thanks — we'll be in touch within 24 hours.
        </h3>
        <p className="mt-3 text-ink-soft/75">
          In the meantime, feel free to message us on Facebook for a faster
          reply.
        </p>
      </div>
    );
  }

  const fieldCls =
    "w-full rounded-sm border border-ink/15 bg-bone px-4 py-3.5 text-sm text-ink placeholder:text-ink-soft/40 focus:border-verde focus:outline-none focus:ring-1 focus:ring-verde/30 transition-colors";
  const labelCls =
    "mb-2 block text-[10px] uppercase tracking-wider3 text-verde-deep";

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldCls}
            placeholder="Maria Dela Cruz"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldCls}
            placeholder="you@email.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="eventType" className={labelCls}>
            What are we shooting?
          </label>
          <select
            id="eventType"
            name="eventType"
            defaultValue=""
            required
            className={fieldCls}
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="wedding">Wedding</option>
            <option value="engagement">Engagement</option>
            <option value="event">Event (graduation, debut, etc.)</option>
            <option value="other">Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor="eventDate" className={labelCls}>
            Date (or rough idea)
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="text"
            className={fieldCls}
            placeholder="e.g. Nov 2026, or TBA"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelCls}>
          Tell us about your day
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={fieldCls}
          placeholder="Where, how many guests, any specifics we should know..."
        />
      </div>

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-b from-verde-soft to-verde px-7 py-4 text-[11px] uppercase tracking-wider3 text-ink-deep shadow-gilded-sm transition-all hover:-translate-y-0.5 hover:shadow-gilded disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send inquiry"}
        <span
          aria-hidden
          className="block h-px w-6 bg-current transition-all duration-300 group-hover:w-10"
        />
      </button>
    </form>
  );
}
