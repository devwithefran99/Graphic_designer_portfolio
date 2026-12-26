import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Admin — Ekram",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }) {
  const session = await getSession();

  if (session?.user?.role !== "admin") {
    redirect("/admin/login");
  }

  return <AdminShell email={session.user.email}>{children}</AdminShell>;
}
