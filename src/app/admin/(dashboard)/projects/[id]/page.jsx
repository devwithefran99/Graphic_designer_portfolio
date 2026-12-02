import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import ProjectForm from "@/components/admin/ProjectForm";
import { getProject } from "@/lib/projects";

export const metadata = {
  title: "Edit project — Admin",
};

export default async function EditProjectPage({ params }) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-paragraph hover:text-primary"
        >
          <FiArrowLeft size={15} />
          Back to projects
        </Link>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-2 text-xs font-semibold text-paragraph hover:text-primary"
        >
          View site
          <FiExternalLink size={13} />
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-black tracking-tight text-heading">
          Edit project
        </h1>
        <p className="mt-1 text-sm text-paragraph">{project.title}</p>
      </div>

      <div className="rounded-2xl border border-line bg-card p-5 sm:p-7">
        <ProjectForm project={project} />
      </div>
    </div>
  );
}
