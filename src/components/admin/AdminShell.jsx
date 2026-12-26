import Link from "next/link";
import LogoMark from "@/components/LogoMark";
import AdminNav from "./AdminNav";
import SignOutButton from "./SignOutButton";

/** Dashboard frame: sidebar on desktop, sticky top bar on phones and tablets. */
export default function AdminShell({ email, children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-page lg:flex-row">
      <aside className="sticky top-0 z-30 border-b border-line bg-card lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r lg:p-6">
        <div className="flex items-center justify-between gap-3 px-4 pt-3 sm:px-8 lg:p-0">
          <Link href="/admin" className="flex min-w-0 items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icon.svg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-[10px] shadow-lg shadow-primary/25"
            />
            <span className="min-w-0">
              <LogoMark className="h-6 w-auto max-w-full" />
              <span className="sr-only">Ekram Husain dashboard</span>
              <span className="block truncate text-[11px] text-paragraph lg:hidden">
                {email}
              </span>
              <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-paragraph lg:block">
                Dashboard
              </span>
            </span>
          </Link>

          <div className="lg:hidden">
            <SignOutButton compact />
          </div>
        </div>

        <div className="lg:mt-8 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
          <AdminNav />
        </div>

        <div className="hidden border-t border-line pt-4 lg:block">
          <p className="mb-2 truncate px-3.5 text-[11px] text-paragraph">
            {email}
          </p>
          <SignOutButton />
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}
