import { sanityClient } from "@/sanity/live";
import { CONTACT_EMAIL_QUERY } from "@/sanity/queries";

type ConsultationPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  countryCode?: unknown;
  details?: unknown;
  companyWebsite?: unknown;
};

function text(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  const form = payload as ConsultationPayload;
  if (text(form.companyWebsite, 200)) {
    return Response.json({ error: "Unable to submit this request." }, { status: 400 });
  }

  const name = text(form.name, 120).replace(/[\r\n\x00-\x1f\x7f]/g, " ");
  const email = text(form.email, 254);
  const phoneInput = text(form.phone, 40);
  const countryCode = text(form.countryCode, 5);
  const phone = `${countryCode}${phoneInput}`.replace(/[\s()-]/g, "");
  const details = text(form.details, 5000);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validPhone = /^\+[1-9]\d{7,14}$/.test(phone) && /^\+[1-9]\d{0,3}$/.test(countryCode);

  if (!name || !validEmail || !details) {
    return Response.json(
      { error: "Please provide your name, a valid email address, and project details." },
      { status: 400 },
    );
  }

  if (!validPhone) {
    return Response.json(
      { error: "Choose a country code and enter a valid phone number." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json(
      { error: "Email sending isn’t configured yet. Please contact us by email." },
      { status: 503 },
    );
  }

  let recipient: string | null | undefined = process.env.CONTACT_EMAIL_TO?.trim();
  if (!recipient) {
    try {
      recipient = await sanityClient
        .withConfig({ useCdn: false })
        .fetch<string | null>(CONTACT_EMAIL_QUERY);
    } catch (error) {
      console.error("Could not load consultation email recipient from Sanity.", error);
      return Response.json(
        { error: "We couldn’t send your request right now. Please try again later." },
        { status: 503 },
      );
    }
  }

  recipient ||= "rabiraconstruction@gmail.com";

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: `Consultation request from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          "",
          "Project details:",
          details,
        ].join("\n"),
      }),
    });
  } catch (error) {
    console.error("Could not reach the email delivery service.", error);
    return Response.json(
      { error: "We couldn’t reach the email service. Please try again later." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error("Email delivery service rejected consultation request.", response.status);
    return Response.json(
      { error: "Your request could not be sent. Please try again later." },
      { status: 502 },
    );
  }

  return Response.json({ message: "Thanks — your consultation request has been sent." });
}
