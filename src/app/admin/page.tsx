import { Suspense } from "react";
import { redirect } from "next/navigation";
import AdminEditor from "@/components/admin-editor";
import { getSiteContent } from "@/lib/site-content";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";

export default function AdminPage() {
  return <Suspense fallback={<main className="admin-login-page"><p>Loading admin…</p></main>}><AdminContent /></Suspense>;
}

async function AdminContent() {
  if (!isAdminConfigured()) return <main className="admin-login-page"><section className="admin-login-card"><p className="section-kicker">Website administration</p><h1>Admin access needs setup</h1><p>Add ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SESSION_SECRET to your local .env.local file, then restart the server.</p></section></main>;
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  return <AdminEditor initialContent={await getSiteContent()} />;
}
