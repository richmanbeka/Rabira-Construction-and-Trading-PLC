import { Suspense } from "react";
import AdminLoginForm from "@/components/admin-login-form";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<main className="admin-login-page"><section className="admin-login-card"><p className="section-kicker">Website administration</p><h1>Sign in</h1></section></main>}>
      <AdminLoginForm />
    </Suspense>
  );
}
