import { revalidatePath, revalidateTag } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSiteContent, isSiteContent, saveSiteContent } from "@/lib/site-content";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Please sign in to manage the website." }, { status: 401 });
  }
  return Response.json(await getSiteContent(), { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Please sign in to manage the website." }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 1_000_000) {
    return Response.json({ error: "The content update is too large." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The content update is not valid JSON." }, { status: 400 });
  }

  if (!isSiteContent(payload)) {
    return Response.json({ error: "Some content fields are missing or invalid. Review the form and try again." }, { status: 400 });
  }

  try {
    await saveSiteContent(payload);
  } catch (error) {
    console.error("Could not save website content.", error);
    return Response.json({ error: "The server could not save the content file." }, { status: 500 });
  }

  revalidatePath("/");
  revalidateTag("site-content", "max");
  return Response.json({ ok: true, message: "Website content saved." });
}
