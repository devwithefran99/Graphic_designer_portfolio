import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import ProjectForm from "@/components/admin/ProjectForm";
import { getProject } from "@/lib/projects";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "Edit project — Admin",
};

export default async function EditProjectPage({ params }) {
  await requireAdmin();

  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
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

      {/* key = fresh form state if you open a different project */}
      <ProjectForm key={project.id} project={project} />
    </div>
  );
}