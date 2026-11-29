"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "sent" | "error" | "invalid" | "offline";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const statusText: Record<Status, string> = {
  idle: "",
  sending: "Sending…",
  sent: "Thanks! Your message was sent.",
  error: "Something went wrong. Please try again later.",
  invalid: "Please fill in every field with a valid email.",
  offline: "The form is not connected yet, so nothing was sent.",
};

const inputClass =
  "w-full min-h-[46px] resize-y rounded-[10px] border border-line bg-bg px-3.5 py-[11px] text-base text-ink transition-colors placeholder:text-faint focus:border-acc focus:outline-none aria-[invalid=true]:border-danger";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState<Set<Field>>(new Set());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(
      (["name", "email", "message"] as const).map((key) => [key, String(data.get(key) ?? "").trim()]),
    ) as Record<Field, string>;

    const errors = new Set<Field>();
    if (!values.name) errors.add("name");
    if (!EMAIL_PATTERN.test(values.email)) errors.add("email");
    if (!values.message) errors.add("message");
    setInvalid(errors);
    if (errors.size > 0) return setStatus("invalid");

    if (!siteConfig.contactEndpoint) return setStatus("offline");

    setStatus("sending");
    try {
      const res = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    required: true,
    "aria-invalid": invalid.has(field),
    className: inputClass,
  });

  return (
    <form
      onSubmit={onSubmit}
      action={siteConfig.contactEndpoint || undefined}
      method="post"
      noValidate
      className="grid gap-1.5"
    >
      <label htmlFor="contact-name" className="text-[13px] text-mut">
        Name
      </label>
      <input {...fieldProps("name")} autoComplete="name" />
      <label htmlFor="contact-email" className="mt-2 text-[13px] text-mut">
        Email
      </label>
      <input {...fieldProps("email")} type="email" autoComplete="email" />
      <label htmlFor="contact-message" className="mt-2 text-[13px] text-mut">
        Message
      </label>
      <textarea {...fieldProps("message")} rows={5} placeholder="Tell me about your project…" />
      <button type="submit" className="btn btn-primary mt-3.5" disabled={status === "sending"}>
        Send message
      </button>
      <p role="status" className="mt-1 min-h-[1.2em] text-[13px] text-mut">
        {statusText[status]}
      </p>
    </form>
  );
}
