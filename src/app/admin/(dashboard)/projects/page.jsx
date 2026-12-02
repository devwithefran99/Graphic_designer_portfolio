import Link from "next/link";
import { FiDownloadCloud, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { listAllProjects } from "@/lib/projects";
import { deleteProject, importStarterProjects } from "./actions";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";

export const metadata = {
  title: "Projects — Admin",
};

export default async function ProjectsPage() {
  const projects = await listAllProjects();

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-heading">
            Projects
          </h1>
          <p className="mt-1 text-sm text-paragraph">
            {projects.length} project{projects.length === 1 ? "" : "s"} in the
            database.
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

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-card p-10 text-center">
          <h2 className="text-lg font-bold text-heading">No projects yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-paragraph">
            Create a project from scratch, or copy the starter projects that
            currently power the site into MongoDB so you can edit them.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/admin/projects/new"
              className="rounded-xl border border-line bg-page px-5 py-2.5 text-sm font-semibold text-heading hover:border-primary/40 hover:text-primary"
            >
              Create manually
            </Link>

            <form action={importStarterProjects}>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-on-primary hover:bg-primary-hover"
              >
                <FiDownloadCloud size={16} />
                Import starter projects
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-4 sm:flex-row sm:items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt=""
                className="h-16 w-20 shrink-0 rounded-xl object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-sm font-bold text-heading">
                    {project.title}
                  </h2>

                  {project.published === false ? (
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-paragraph">
                      Draft
                    </span>
                  ) : (
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      Published
                    </span>
                  )}

                  {project.featured && (
                    <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-500">
                      Featured
                    </span>
                  )}
                </div>

                <p className="mt-1 truncate text-xs text-paragraph">
                  {[project.category, project.year, project.client]
                    .filter(Boolean)
                    .join(" · ") || "No details yet"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-page px-3 py-2 text-xs font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <FiEdit2 size={14} />
                  Edit
                </Link>

                <form action={deleteProject}>
                  <input type="hidden" name="id" value={project.id} />
                  <ConfirmSubmit
                    message={`Delete "${project.title}"? This cannot be undone.`}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-page px-3 py-2 text-xs font-semibold text-paragraph transition-colors hover:border-red-400/40 hover:text-red-500"
                  >
                    <FiTrash2 size={14} />
                    Delete
                  </ConfirmSubmit>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
