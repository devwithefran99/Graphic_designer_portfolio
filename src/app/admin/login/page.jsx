import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = {
  title: "Admin Login — Ekram",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getSession();

  if (session?.user?.role === "admin") {
    redirect("/admin");
  }

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-16">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-primary/15 blur-[140px]" />
      </div>

      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-paragraph transition-colors hover:text-primary"
          >
            <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-gradient-to-br from-primary to-primary-hover font-display text-lg font-extrabold text-on-primary shadow-lg shadow-primary/25">
              E
            </span>
            Ekram Portfolio
          </Link>

          <h1 className="mt-6 text-3xl font-black tracking-tight text-heading">
            Admin sign in
          </h1>
          <p className="mt-2 text-sm text-paragraph">
            Manage projects and messages.
          </p>
        </div>

        <div className="rounded-[24px] border border-line bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-paragraph/70">
          <Link href="/" className="hover:text-primary">
            ← Back to portfolio
          </Link>
        </p>
      </div>
    </div>
  );
}
