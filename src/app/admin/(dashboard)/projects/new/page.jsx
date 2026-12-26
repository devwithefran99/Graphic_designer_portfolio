import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import ProjectForm from "@/components/admin/ProjectForm";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "New project — Admin",
};

export default async function NewProjectPage() {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link
        href="/admin/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-paragraph hover:text-primary"
      >
        <FiArrowLeft size={15} />
        Back to projects
      </Link>

      <div>
        <h1 className="text-3xl font-black tracking-tight text-heading">
          New project
        </h1>
        <p className="mt-1 text-sm text-paragraph">
          Add a title, pick a category and upload your images. Turn off
          &ldquo;Published&rdquo; to keep it as a draft.
        </p>
      </div>

      <ProjectForm />
    </div>
  );
}