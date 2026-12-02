import Link from "next/link";
import {
  FiInbox,
  FiFolder,
  FiEye,
  FiPlus,
  FiArrowRight,
} from "react-icons/fi";
import { getDb } from "@/lib/db";
import { listAllProjects } from "@/lib/projects";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "Overview — Admin",
};

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString();
}

export default async function AdminOverviewPage() {
  await requireAdmin();

  const projects = await listAllProjects();
  const published = projects.filter((project) => project.published !== false);

  let messages = [];
  let unread = 0;

  try {
    const collection = getDb().collection("messages");
    messages = await collection.find({}).sort({ createdAt: -1 }).limit(5).toArray();
    unread = await collection.countDocuments({
      read: { $ne: true },
      archived: { $ne: true },
    });
  } catch (error) {
    console.error("Could not load messages.", error);
  }

  const stats = [
    {
      label: "Projects",
      value: projects.length,
      hint: "in the database",
      Icon: FiFolder,
    },
    {
      label: "Published",
      value: published.length,
      hint: "visible on the site",
      Icon: FiEye,
    },
    {
      label: "Unread messages",
      value: unread,
      hint: "waiting for you",
      Icon: FiInbox,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-heading">
            Overview
          </h1>
          <p className="mt-1 text-sm text-paragraph">
            A quick look at your portfolio.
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

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, hint, Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-line bg-card p-5"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon size={18} />
            </span>
            <p className="mt-4 text-3xl font-black tracking-tight text-heading">
              {value}
            </p>
            <p className="mt-1 text-sm font-semibold text-heading">{label}</p>
            <p className="text-xs text-paragraph/70">{hint}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <h2 className="text-sm font-bold text-heading">Latest messages</h2>
          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            Open inbox
            <FiArrowRight size={13} />
          </Link>
        </div>

        {messages.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-paragraph">
            No messages yet. They will show up here after someone uses the
            contact form.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {messages.map((message) => (
              <li key={String(message._id)} className="px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-heading">
                    {message.name}
                    {!message.read && !message.archived && (
                      <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                        New
                      </span>
                    )}
                  </p>
                  <span className="text-[11px] text-paragraph/70">
                    {formatDate(message.createdAt)}
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-paragraph">
                  {message.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
