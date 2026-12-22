"use client";

import { FormEvent, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

type SubmitStatus = { kind: "success" | "error"; message: string };

export default function ConsultationForm() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<SubmitStatus | null>(null);

  async function sendConsultation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setPending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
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
              Phone number <span>Include country code, e.g. +251</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+251 912 345 678"
                pattern="\+[1-9][0-9\s()-]{7,18}"
                title="Enter your number with a country code, for example +251 912 345 678."
                required
              />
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
