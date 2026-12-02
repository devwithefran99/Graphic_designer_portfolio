import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import ProjectForm from "@/components/admin/ProjectForm";

export const metadata = {
  title: "New project — Admin",
};

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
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
          Drafts stay hidden on the public site until published.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-card p-5 sm:p-7">
        <ProjectForm />
      </div>
    </div>
  );
}
