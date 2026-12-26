import { createAdminCookieHeader, credentialsMatch } from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
    return Response.json({ error: "Admin access needs an ADMIN_USERNAME and ADMIN_PASSWORD in the server environment." }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Enter your username and password." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || !("username" in payload) || !("password" in payload) || !credentialsMatch(payload.username, payload.password)) {
    return Response.json({ error: "The username or password is incorrect." }, { status: 401 });
  }

  const response = Response.json({ ok: true });
  response.headers.set("Set-Cookie", createAdminCookieHeader());
  return response;
}
