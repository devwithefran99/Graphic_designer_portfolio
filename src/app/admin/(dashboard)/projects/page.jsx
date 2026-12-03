import Link from "next/link";
import {
  FiEdit2,
  FiEye,
  FiEyeOff,
  FiImage,
  FiPlus,
  FiStar,
  FiTrash2,
} from "react-icons/fi";
import { CATEGORY_NAMES } from "@/lib/categories";
import { listAllProjects } from "@/lib/projects";
import { requireAdmin } from "@/lib/session";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";
import { deleteProject, setProjectPublished } from "./actions";

export const metadata = {
  title: "Projects — Admin",
};

export default async function ProjectsPage({ searchParams }) {
  await requireAdmin();

  const { category: selected = "all" } = await searchParams;
  const projects = await listAllProjects();

  // Projects saved before the four categories existed.
  const uncategorised = projects.filter(
    (project) => !CATEGORY_NAMES.includes(project.category)
  );

  const filters = [
    { key: "all", label: "All", count: projects.length },
    ...CATEGORY_NAMES.map((name) => ({
      key: name,
      label: name,
      count: projects.filter((project) => project.category === name).length,
    })),
    ...(uncategorised.length
      ? [{ key: "none", label: "Needs category", count: uncategorised.length }]
      : []),
  ];

  const shown =
    selected === "all"
      ? projects
      : selected === "none"
        ? uncategorised
        : projects.filter((project) => project.category === selected);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-heading">
            Projects
          </h1>
          <p className="mt-1 text-sm text-paragraph">
            {projects.length} project{projects.length === 1 ? "" : "s"} in total.
            Lower sort numbers show first on your site.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover"
        >
          <FiPlus size={16} />
          New project
        </Link>
      </div>

      {projects.length > 0 && (
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filters.map(({ key, label, count }) => {
            const active = selected === key;

            return (
              <Link
                key={key}
                href={key === "all" ? "/admin/projects" : `/admin/projects?category=${encodeURIComponent(key)}`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-on-primary"
                    : "border-line bg-card text-paragraph hover:border-primary/40 hover:text-primary"
                }`}
              >
                {label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                    active ? "bg-white/20" : "bg-primary/10 text-primary"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </Link>
            );
          })}
        </div>
      )}

      {projects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-card p-12 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
            <FiImage size={24} />
          </span>
          <h2 className="mt-5 text-lg font-bold text-heading">
            Add your first project
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-paragraph">
            Upload a thumbnail and one tall image of your work. It shows up on
            your portfolio as soon as you publish it.
          </p>
          <Link
            href="/admin/projects/new"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 hover:bg-primary-hover"
          >
            <FiPlus size={16} />
            New project
          </Link>
        </div>
      ) : shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line bg-card p-10 text-center text-sm text-paragraph">
          No projects in this category yet.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {shown.map((project) => {
            const isDraft = project.published === false;

            return (
              <article
                key={project.id}
                className="group overflow-hidden rounded-3xl border border-line bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="relative block aspect-[404/316] overflow-hidden bg-secondary"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt=""
                    className={`h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 ${
                      isDraft ? "opacity-50 grayscale" : ""
                    }`}
                  />

                  <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                        isDraft
                          ? "bg-black/60 text-white"
                          : "bg-primary text-on-primary"
                      }`}
                    >
                      {isDraft ? "Draft" : "Live"}
                    </span>

                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
                        <FiStar size={10} /> Featured
                      </span>
                    )}
                  </div>

                  <span className="absolute right-3 top-3 grid h-8 min-w-8 place-items-center rounded-full bg-black/60 px-2 text-[11px] font-bold tabular-nums text-white backdrop-blur-md">
                    #{project.order ?? 0}
                  </span>
                </Link>

                <div className="p-5">
                  <h2 className="truncate text-base font-bold text-heading">
                    {project.title}
                  </h2>
                  <p className="mt-1 truncate text-xs text-paragraph">
                    {[project.category || "No category", project.year, project.client]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <Link
                      href={`/admin/projects/${project.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-line bg-page px-3 py-2 text-xs font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <FiEdit2 size={14} />
                      Edit
                    </Link>

                    <form action={setProjectPublished}>
                      <input type="hidden" name="id" value={project.id} />
                      <input
                        type="hidden"
                        name="published"
                        value={isDraft ? "1" : "0"}
                      />
                      <button
                        type="submit"
                        aria-label={isDraft ? "Publish" : "Unpublish"}
                        title={isDraft ? "Publish" : "Unpublish"}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-page text-paragraph transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        {isDraft ? <FiEye size={15} /> : <FiEyeOff size={15} />}
                      </button>
                    </form>

                    <form action={deleteProject}>
                      <input type="hidden" name="id" value={project.id} />
                      <ConfirmSubmit
                        message={`Delete "${project.title}"? Its images will be removed too. This cannot be undone.`}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-page text-paragraph transition-colors hover:border-red-400/40 hover:text-red-500"
                      >
                        <FiTrash2 size={15} />
                      </ConfirmSubmit>
                    </form>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}