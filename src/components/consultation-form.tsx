"use client";

import { FormEvent, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

type SubmitStatus = { kind: "success" | "error"; message: string };

const countryCodes = [
  ["ET", "🇪🇹", "Ethiopia", "+251"], ["US", "🇺🇸", "United States", "+1"],
  ["CA", "🇨🇦", "Canada", "+1"], ["GB", "🇬🇧", "United Kingdom", "+44"],
  ["AE", "🇦🇪", "United Arab Emirates", "+971"], ["SA", "🇸🇦", "Saudi Arabia", "+966"],
  ["KE", "🇰🇪", "Kenya", "+254"], ["UG", "🇺🇬", "Uganda", "+256"],
  ["TZ", "🇹🇿", "Tanzania", "+255"], ["SO", "🇸🇴", "Somalia", "+252"],
  ["ER", "🇪🇷", "Eritrea", "+291"], ["SD", "🇸🇩", "Sudan", "+249"],
  ["SS", "🇸🇸", "South Sudan", "+211"], ["DJ", "🇩🇯", "Djibouti", "+253"],
  ["EG", "🇪🇬", "Egypt", "+20"], ["ZA", "🇿🇦", "South Africa", "+27"],
  ["NG", "🇳🇬", "Nigeria", "+234"], ["GH", "🇬🇭", "Ghana", "+233"],
  ["IN", "🇮🇳", "India", "+91"], ["PK", "🇵🇰", "Pakistan", "+92"],
  ["CN", "🇨🇳", "China", "+86"], ["JP", "🇯🇵", "Japan", "+81"],
  ["AU", "🇦🇺", "Australia", "+61"], ["DE", "🇩🇪", "Germany", "+49"],
  ["FR", "🇫🇷", "France", "+33"], ["IT", "🇮🇹", "Italy", "+39"],
  ["NL", "🇳🇱", "Netherlands", "+31"], ["TR", "🇹🇷", "Türkiye", "+90"],
  ["BR", "🇧🇷", "Brazil", "+55"], ["MX", "🇲🇽", "Mexico", "+52"],
] as const;

export default function ConsultationForm() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [countryCode, setCountryCode] = useState("+251");
  const countryFlag = countryCodes.find(([, , , dialCode]) => dialCode === countryCode)?.[1] || "🌐";
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<SubmitStatus | null>(null);

  async function sendConsultation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setPending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: `${formData.get("countryCode")}${formData.get("phone")}`,
          message: formData.get("details"),
          companyWebsite: formData.get("companyWebsite"),
        }),
      });
      const result = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus({
          kind: "error",
          message: result.error || "Your request could not be sent. Please try again.",
        });
        return;
      }

      form.reset();
      setStatus({
        kind: "success",
        message: result.message || "Your consultation request has been sent.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn’t reach the email service. Please try again later.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button
        className="button button-light"
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        Request a Consultation <ArrowRight size={16} />
      </button>

      <dialog
        className="consultation-dialog"
        ref={dialogRef}
        aria-labelledby="consultation-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onClose={() => setStatus(null)}
      >
        <div className="consultation-dialog-header">
          <div>
            <p className="section-kicker">Let&apos;s talk</p>
            <h2 id="consultation-title">Request a Consultation</h2>
          </div>
          <button
            className="consultation-close"
            type="button"
            aria-label="Close consultation form"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={20} />
          </button>
        </div>

        <p className="consultation-intro">
          Tell us about your project and our team will get back to you.
        </p>

        <form className="consultation-form" onSubmit={sendConsultation} onChange={() => setStatus(null)}>
          <label className="consultation-honeypot" aria-hidden="true">
            Leave this field empty
            <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
          </label>
          <label>
            Your name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <div className="consultation-form-row">
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Phone number
              <span className="phone-input-row">
                <span className="phone-country-code">
                <span className="phone-country-flag" aria-hidden="true">{countryFlag}</span>
                <input
                  aria-label="Country calling code"
                  name="countryCode"
                  type="tel"
                  inputMode="tel"
                  list="country-code-options"
                  autoComplete="tel-country-code"
                  value={countryCode}
                  onChange={(event) => setCountryCode(event.target.value)}
                  pattern="\+[1-9][0-9]{0,3}"
                  title="Choose a flagged country code or type one, such as +358."
                  required
                />
                <datalist id="country-code-options">
                  {countryCodes.map(([code, flag, country, dialCode]) => (
                    <option key={code} value={dialCode} label={`${flag} ${country} (${dialCode})`} />
                  ))}
                </datalist>
                </span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel-national"
                  inputMode="tel"
                  placeholder="912 345 678"
                  pattern="[0-9\s()-]{6,18}"
                  title="Enter your phone number without the country calling code."
                  required
                />
              </span>
            </label>
          </div>
          <label>
            Project details
            <textarea name="details" rows={4} required />
          </label>
          <button className="button button-primary" type="submit" disabled={pending}>
            {pending ? "Sending..." : "Send request"} <ArrowRight size={16} />
          </button>
          {status ? (
            <p
              className={status.kind === "success" ? "consultation-status success" : "consultation-status error"}
              role={status.kind === "error" ? "alert" : "status"}
            >
              {status.message}
            </p>
          ) : null}
        </form>
      </dialog>
    </>
  );
}
