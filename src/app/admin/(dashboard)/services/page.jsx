import Link from "next/link";
import {
  FiBriefcase,
  FiEdit2,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import { listServices } from "@/lib/services";
import { requireAdmin } from "@/lib/session";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";
import { deleteService } from "./actions";

export const metadata = {
  title: "Services — Admin",
};

export default async function ServicesPage() {
  await requireAdmin();

  const services = await listServices();

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-heading">
            Services
          </h1>
          <p className="mt-1 text-sm text-paragraph">
            {services.length} service{services.length === 1 ? "" : "s"} in the
            stacked cards. Lower sort numbers show first.
          </p>
        </div>

        <Link
          href="/admin/services/new"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover"
        >
          <FiPlus size={16} />
          New service
        </Link>
      </div>

      {services.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-card p-12 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
            <FiBriefcase size={24} />
          </span>
          <h2 className="mt-5 text-lg font-bold text-heading">
            Add your first service
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-paragraph">
            Give it a category, a title and a short description. It appears in
            the Services section right away.
          </p>
          <Link
            href="/admin/services/new"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 hover:bg-primary-hover"
          >
            <FiPlus size={16} />
            New service
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="flex flex-col rounded-3xl border border-line bg-card p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                  {String(index + 1).padStart(2, "0")}
                  {service.category ? ` · ${service.category}` : ""}
                </span>
                <span className="text-[11px] font-bold tabular-nums text-paragraph/40">
                  #{service.order}
                </span>
              </div>

              <h2 className="mt-3 text-lg font-bold leading-snug text-heading">
                {service.title}
              </h2>

              <p className="mt-2 line-clamp-3 text-sm leading-6 text-paragraph">
                {service.description || "No description yet."}
              </p>

              {service.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-line bg-page px-2.5 py-1 text-[10px] font-semibold text-paragraph"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-auto flex items-center gap-2 border-t border-line pt-4">
                <Link
                  href={`/admin/services/${service.id}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-line bg-page px-3 py-2 text-xs font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <FiEdit2 size={14} />
                  Edit
                </Link>

                <form action={deleteService}>
                  <input type="hidden" name="id" value={service.id} />
                  <ConfirmSubmit
                    message={`Delete "${service.title}"? It will disappear from the site.`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-page text-paragraph transition-colors hover:border-red-400/40 hover:text-red-500"
                  >
                    <FiTrash2 size={15} />
                  </ConfirmSubmit>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
