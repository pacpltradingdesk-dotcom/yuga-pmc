"use client";

import { useState, useId } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { contact } from "@/content/company";

type FormStatus = "idle" | "submitting" | "success" | "error";

const INTEREST_OPTIONS = [
  "PMC / Plant Setup",
  "Technology & Software",
  "Capital & Fundraising",
  "General",
] as const;

interface FormValues {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
  interest?: string;
}

interface LeadFormProps {
  defaultInterest?: string;
}

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.phone.trim()) errors.phone = "Phone is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.interest) errors.interest = "Please select an interest.";
  return errors;
}

const INPUT_BASE =
  "w-full bg-surface border border-border rounded-[var(--radius-card)] px-4 py-2.5 text-sm text-text placeholder:text-muted transition-colors duration-[var(--duration)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus-visible:ring-red-500";

export function LeadForm({ defaultInterest = "" }: LeadFormProps): React.ReactElement {
  const uid = useId();
  const supportEmail = contact.emails[0] ?? "sales@princeshah.com";

  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    interest: INTEREST_OPTIONS.includes(defaultInterest as typeof INTEREST_OPTIONS[number])
      ? defaultInterest
      : "",
    message: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  function field(name: keyof FormValues) {
    return {
      id: `${uid}-${name}`,
      name,
      value: values[name],
      "aria-describedby": errors[name as keyof FieldErrors] ? `${uid}-${name}-err` : undefined,
      "aria-invalid": (errors[name as keyof FieldErrors] && touched[name]) ? true : undefined,
      onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
      ) => {
        const next = { ...values, [name]: e.target.value };
        setValues(next);
        if (touched[name]) setErrors(validate(next));
      },
    } as const;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();

    // Mark all fields touched so errors show
    setTouched({ name: true, phone: true, email: true, interest: true, message: true });
    const fieldErrors = validate(values);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");
    setErrors({});

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: values.name,
            phone: values.phone,
            email: values.email,
            interest: values.interest,
            message: values.message,
          }),
        });

        if (!res.ok) throw new Error("Submission failed");
        setStatus("success");
      } catch {
        setStatus("error");
      }
    } else {
      // Fallback: mailto
      const subject = encodeURIComponent(
        `[YUGA Enquiry] ${values.interest} — ${values.name}`,
      );
      const body = encodeURIComponent(
        [
          `Name: ${values.name}`,
          `Phone: ${values.phone}`,
          `Email: ${values.email}`,
          `Interest: ${values.interest}`,
          `Message: ${values.message}`,
        ].join("\n"),
      );
      window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
      setStatus("success");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[var(--radius-card)] bg-surface border border-border p-8 text-center flex flex-col gap-3"
      >
        <span className="text-accent-3 text-2xl" aria-hidden="true">✓</span>
        <p className="font-display text-lg font-semibold text-text" style={{ fontFamily: "var(--font-display)" }}>
          Message sent
        </p>
        <p className="text-muted text-sm">
          Thanks — we&apos;ll be in touch within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${uid}-name`} className="text-sm font-medium text-text">
          Name <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <input
          {...field("name")}
          id={`${uid}-name`}
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          className={INPUT_BASE}
          required
        />
        {touched.name && errors.name && (
          <p id={`${uid}-name-err`} role="alert" className="text-xs text-red-400">
            {errors.name}
          </p>
        )}
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${uid}-phone`} className="text-sm font-medium text-text">
          Phone <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <input
          {...field("phone")}
          id={`${uid}-phone`}
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          className={INPUT_BASE}
          required
        />
        {touched.phone && errors.phone && (
          <p id={`${uid}-phone-err`} role="alert" className="text-xs text-red-400">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${uid}-email`} className="text-sm font-medium text-text">
          Email <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <input
          {...field("email")}
          id={`${uid}-email`}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={INPUT_BASE}
          required
        />
        {touched.email && errors.email && (
          <p id={`${uid}-email-err`} role="alert" className="text-xs text-red-400">
            {errors.email}
          </p>
        )}
      </div>

      {/* Interest */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${uid}-interest`} className="text-sm font-medium text-text">
          Interest <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <select
          {...field("interest")}
          id={`${uid}-interest`}
          className={cn(INPUT_BASE, "appearance-none cursor-pointer")}
          required
        >
          <option value="" disabled>
            Select an area…
          </option>
          {INTEREST_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {touched.interest && errors.interest && (
          <p id={`${uid}-interest-err`} role="alert" className="text-xs text-red-400">
            {errors.interest}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${uid}-message`} className="text-sm font-medium text-text">
          Message
        </label>
        <textarea
          {...field("message")}
          id={`${uid}-message`}
          rows={4}
          placeholder="Tell us about your project or question…"
          className={cn(INPUT_BASE, "resize-y min-h-[100px]")}
        />
      </div>

      {/* Error banner */}
      {status === "error" && (
        <p role="alert" aria-live="assertive" className="text-sm text-red-400 bg-red-950/30 border border-red-900/50 rounded-lg px-4 py-3">
          Something went wrong. Please try again or email us directly at{" "}
          <a href={`mailto:${supportEmail}`} className="underline hover:text-red-300">
            {supportEmail}
          </a>
          .
        </p>
      )}

      {/* Submit */}
      <Button
        type="submit"
        variant="primary"
        disabled={status === "submitting"}
        className="w-full justify-center mt-1"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
