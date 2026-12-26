import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import ResumeForm from "@/components/admin/ResumeForm";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "New resume entry — Admin",
};

export default async function NewResumeEntryPage({ searchParams }) {
  await requireAdmin();

  const { kind } = await searchParams;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/admin/resume"
        className="inline-flex items-center gap-2 text-sm font-semibold text-paragraph hover:text-primary"
      >
        <FiArrowLeft size={15} />
        Back to resume
      </Link>

      <h1 className="text-3xl font-black tracking-tight text-heading">
        New resume entry
      </h1>

      <ResumeForm
        defaultKind={kind === "education" ? "education" : "experience"}
      />
    </div>
  );
}
