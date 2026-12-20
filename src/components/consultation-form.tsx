"use client";

import { FormEvent, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

export default function ConsultationForm() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draftHref, setDraftHref] = useState<string | null>(null);

  function prepareEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const phone = String(formData.get("phone") || "Not provided");
    const details = String(formData.get("details"));
    const subject = encodeURIComponent(`Consultation request from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nProject details:\n${details}`,
    );

    setDraftHref(`mailto:rabiraconstruction@gmail.com?subject=${subject}&body=${body}`);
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
        onClose={() => setDraftHref(null)}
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
          Tell us about your project. We&apos;ll prepare an email for you to review and send.
        </p>

        <form
          className="consultation-form"
          onSubmit={prepareEmailDraft}
          onChange={() => setDraftHref(null)}
        >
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
              Phone number <span>(optional)</span>
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
          </div>
          <label>
            Project details
            <textarea name="details" rows={4} required />
          </label>
          <button className="button button-primary" type="submit">
            Prepare email <ArrowRight size={16} />
          </button>
          {draftHref && (
            <div className="consultation-draft" role="status">
              <p>Your request is ready. Open the email draft to send it to us.</p>
              <a className="button button-light" href={draftHref}>
                Open email draft <ArrowRight size={16} />
              </a>
            </div>
          )}
        </form>
      </dialog>
    </>
  );
}
