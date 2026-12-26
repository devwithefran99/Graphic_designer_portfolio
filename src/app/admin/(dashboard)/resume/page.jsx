import Link from "next/link";
import {
  FiBookOpen,
  FiBriefcase,
  FiEdit2,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import { listResume } from "@/lib/resume";
import { requireAdmin } from "@/lib/session";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";
import { deleteResumeEntry } from "./actions";

export const metadata = {
  title: "Resume — Admin",
};

const groups = [
  { kind: "experience", label: "Experience", Icon: FiBriefcase },
  { kind: "education", label: "Education", Icon: FiBookOpen },
];

export default async function ResumePage() {
  await requireAdmin();

  const entries = await listResume();

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-heading">
          Resume
        </h1>
        <p className="mt-1 text-sm text-paragraph">
          The two tabs of the Education &amp; Experience section. Lower sort
          numbers show first.
        </p>
      </div>

      {groups.map(({ kind, label, Icon }) => {
        const items = entries.filter((entry) => entry.kind === kind);

        return (
          <section
            key={kind}
            className="rounded-3xl border border-line bg-card p-5 sm:p-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 text-base font-bold text-heading">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={17} />
                </span>
                {label}
                <span className="text-xs font-semibold text-paragraph/60">
                  {items.length}
                </span>
              </h2>

              <Link
                href={`/admin/resume/new?kind=${kind}`}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover"
              >
                <FiPlus size={14} />
                Add {label.toLowerCase()}
              </Link>
            </div>

            {items.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line px-5 py-8 text-center text-sm text-paragraph">
                Nothing here yet.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {items.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="w-8 text-xs font-bold tabular-nums text-paragraph/50">
                      #{entry.order}
                    </span>

                    <div className="min-w-0 flex-1 basis-48">
                      <h3 className="text-sm font-bold text-heading">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-5 text-paragraph">
                        {[entry.org, entry.period, entry.location]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/resume/${entry.id}`}
                        className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-page px-3 text-xs font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        <FiEdit2 size={14} />
                        Edit
                      </Link>

                      <form action={deleteResumeEntry}>
                        <input type="hidden" name="id" value={entry.id} />
                        <ConfirmSubmit
                          message={`Delete "${entry.title}"? It will disappear from the site.`}
                          className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-page text-paragraph transition-colors hover:border-red-400/40 hover:text-red-500"
                        >
                          <FiTrash2 size={15} aria-label="Delete" />
                        </ConfirmSubmit>
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
