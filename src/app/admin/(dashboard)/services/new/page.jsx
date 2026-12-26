import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import ServiceForm from "@/components/admin/ServiceForm";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "New service — Admin",
};

export default async function NewServicePage() {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link
        href="/admin/services"
        className="inline-flex items-center gap-2 text-sm font-semibold text-paragraph hover:text-primary"
      >
        <FiArrowLeft size={15} />
        Back to services
      </Link>

      <div>
        <h1 className="text-3xl font-black tracking-tight text-heading">
          New service
        </h1>
        <p className="mt-1 text-sm text-paragraph">
          Add a category, title and description. Leave the sort order empty to
          put it at the end.
        </p>
      </div>

      <ServiceForm />
    </div>
  );
}
