import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import ServiceForm from "@/components/admin/ServiceForm";
import { getService } from "@/lib/services";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "Edit service — Admin",
};

export default async function EditServicePage({ params }) {
  await requireAdmin();

  const { id } = await params;
  const service = await getService(id);

  if (!service) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-paragraph hover:text-primary"
        >
          <FiArrowLeft size={15} />
          Back to services
        </Link>

        <Link
          href="/#services"
          target="_blank"
          className="inline-flex items-center gap-2 text-xs font-semibold text-paragraph hover:text-primary"
        >
          View section
          <FiExternalLink size={13} />
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-black tracking-tight text-heading">
          Edit service
        </h1>
        <p className="mt-1 text-sm text-paragraph">{service.title}</p>
      </div>

      {/* key = fresh form state if you open a different service */}
      <ServiceForm key={service.id} service={service} />
    </div>
  );
}
