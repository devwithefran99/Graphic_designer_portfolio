import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import ResumeForm from "@/components/admin/ResumeForm";
import { getResumeEntry } from "@/lib/resume";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "Edit resume entry — Admin",
};

export default async function EditResumeEntryPage({ params }) {
  await requireAdmin();

  const { id } = await params;
  const entry = await getResumeEntry(id);

  if (!entry) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/admin/resume"
        className="inline-flex items-center gap-2 text-sm font-semibold text-paragraph hover:text-primary"
      >
        <FiArrowLeft size={15} />
        Back to resume
      </Link>

      <div>
        <h1 className="text-3xl font-black tracking-tight text-heading">
          Edit resume entry
        </h1>
        <p className="mt-1 text-sm text-paragraph">{entry.title}</p>
      </div>

      {/* key = fresh form state if you open a different entry */}
      <ResumeForm key={entry.id} entry={entry} />
    </div>
  );
}
