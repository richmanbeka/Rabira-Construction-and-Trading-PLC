import { Resend } from "resend";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
};

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value.trim().replace(/[\r\n\x00-\x1f\x7f]/g, " ").slice(0, maxLength)
    : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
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

  const form = payload as ContactPayload;
  if (cleanText(form.companyWebsite, 200)) {
    return Response.json({ error: "Unable to submit this request." }, { status: 400 });
  }

  const name = cleanText(form.name, 120);
  const email = cleanText(form.email, 254);
  const phone = cleanText(form.phone, 40);
  const message = typeof form.message === "string" ? form.message.trim().slice(0, 5000) : "";

  if (!name || !email || !message) {
    return Response.json(
      { error: "Please provide your name, email address, and project details." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Email sending isn’t configured yet. Please contact us by email." },
      { status: 503 },
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "Not provided");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
  const resend = new Resend(apiKey);

  try {
    const [companyEmail, customerEmail] = await Promise.all([
      resend.emails.send({
        from: "Rabira Website <info@rabcon.et>",
        // Temporarily replace this with a Gmail address if the company inbox is not set up yet.
        to: ["info@rabcon.et"],
        replyTo: email,
        subject: `New Consultation Request from ${name}`,
        html: `
          <h2>New consultation request</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <p><strong>Project details:</strong></p>
          <p>${safeMessage}</p>
        `,
      }),
      resend.emails.send({
        from: "Rabira Construction & Trading PLC <info@rabcon.et>",
        to: [email],
        subject: "We received your consultation request",
        html: `
          <p>Hello ${safeName},</p>
          <p>Thank you for contacting Rabira Construction &amp; Trading PLC.</p>
          <p>We received your consultation request, and our team will follow up with you soon.</p>
          <p>Regards,<br />Rabira Construction &amp; Trading PLC</p>
        `,
      }),
    ]);

    if (companyEmail.error || customerEmail.error) {
      console.error("Resend could not deliver one or more consultation emails.", {
        companyEmailError: companyEmail.error?.message,
        customerEmailError: customerEmail.error?.message,
      });
      return Response.json(
        { error: "Your request could not be sent. Please try again later." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Could not send consultation emails through Resend.", error);
    return Response.json(
      { error: "We couldn’t reach the email service. Please try again later." },
      { status: 502 },
    );
  }

  return Response.json({ message: "Thanks — your consultation request has been sent." });
}
