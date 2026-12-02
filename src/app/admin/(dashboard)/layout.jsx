import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import AdminNav from "@/components/admin/AdminNav";
import SignOutButton from "@/components/admin/SignOutButton";

export const metadata = {
  title: "Admin — Ekram",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }) {
  const session = await getSession();

  if (session?.user?.role !== "admin") {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-page lg:flex-row">
      <aside className="flex flex-col gap-4 border-b border-line bg-card p-5 lg:min-h-dvh lg:w-64 lg:border-b-0 lg:border-r lg:p-6">
        <Link href="/admin" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-gradient-to-br from-primary to-primary-hover font-display text-lg font-extrabold text-on-primary shadow-lg shadow-primary/25">
            E
          </span>
          <span>
            <span className="block text-sm font-bold text-heading">Dashboard</span>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-paragraph">
              Ekram Portfolio
            </span>
          </span>
        </Link>

        <div className="lg:mt-4 lg:flex-1">
          <AdminNav />
        </div>

        <div className="hidden border-t border-line pt-4 lg:block">
          <p className="mb-2 truncate px-3.5 text-[11px] text-paragraph/70">
            {session.user.email}
          </p>
          <SignOutButton />
        </div>
      </aside>

      <div className="flex-1">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 lg:hidden">
          <span className="truncate text-xs text-paragraph">
            {session.user.email}
          </span>
          <div className="w-36">
            <SignOutButton />
          </div>
        </div>

        <main className="p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
