import Link from "next/link";
import {
  FiArrowRight,
  FiBriefcase,
  FiExternalLink,
  FiFileText,
  FiFolder,
  FiInbox,
  FiPlus,
  FiSettings,
  FiUsers,
} from "react-icons/fi";
import VisitorChart from "./VisitorChart";
import ProjectImage from "@/components/work/ProjectImage";
import { CATEGORY_NAMES } from "@/lib/categories";

const TIME_ZONE = "Asia/Dhaka";

function formatDate(value, options) {
  const date = new Date(value ?? NaN);

  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-GB", { timeZone: TIME_ZONE, ...options });
}

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

function StatTile({ href, label, value, hint, Icon, highlight }) {
  return (
    <Link
      href={href}
      className={`group flex flex-col rounded-2xl border bg-card p-4 transition-colors hover:border-primary sm:p-5 ${
        highlight ? "border-primary/60" : "border-line"
      }`}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-paragraph sm:text-sm">
          {label}
        </span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg sm:h-9 sm:w-9 ${
            highlight
              ? "bg-primary text-on-primary"
              : "bg-primary/10 text-primary"
          }`}
        >
          <Icon size={16} />
        </span>
      </span>
      <span className="mt-3 text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
        {value}
      </span>
      <span className="mt-1 text-xs leading-5 text-paragraph">{hint}</span>
    </Link>
  );
}

function Panel({ title, href, linkLabel, className = "", children }) {
  return (
    <section
      className={`min-w-0 rounded-2xl border border-line bg-card ${className}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 pb-3 pt-4 sm:px-6 sm:pt-5">
        <h2 className="text-base font-bold text-heading">{title}</h2>
        {href && (
          <Link
            href={href}
            className="inline-flex shrink-0 items-center gap-1.5 py-1 text-xs font-semibold text-primary hover:underline"
          >
            {linkLabel}
            <FiArrowRight size={13} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Messages({ messages }) {
  if (!messages) {
    return (
      <p className="px-4 pb-8 pt-4 text-sm text-paragraph sm:px-6">
        Messages could not be loaded. Refresh the page to try again.
      </p>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="px-6 pb-10 pt-6 text-center">
        <FiInbox size={26} className="mx-auto text-primary" />
        <p className="mt-3 text-sm font-semibold text-heading">
          No messages yet
        </p>
        <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-paragraph">
          Anything sent through your contact form shows up here.
        </p>
      </div>
    );
  }

  return (
    <ul className="pb-2">
      {messages.map((message) => (
        <li key={message.id} className="border-t border-line/60 first:border-t-0">
          <Link
            href="/admin/messages"
            className="flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-muted sm:px-6"
          >
            <span
              aria-hidden
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ${
                message.unread
                  ? "bg-primary text-on-primary"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {(message.name.trim()[0] || "?").toUpperCase()}
            </span>

            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2">
                <span
                  className={`truncate text-sm text-heading ${
                    message.unread ? "font-bold" : "font-medium"
                  }`}
                >
                  {message.name}
                </span>
                {message.unread && (
                  <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                    New
                  </span>
                )}
                <span className="ml-auto shrink-0 text-xs text-paragraph">
                  {formatDate(message.createdAt, {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </span>
              <span className="mt-0.5 line-clamp-2 break-words text-xs leading-5 text-paragraph sm:line-clamp-1">
                {message.message}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* One measure, so one hue. Every bar carries its own name and value. */
function CategoryBars({ projects }) {
  const rows = CATEGORY_NAMES.map((name) => ({
    name,
    count: projects.filter((project) => project.category === name).length,
  }));
  const max = Math.max(1, ...rows.map((row) => row.count));

  return (
    <ul className="space-y-1 px-2 pb-4 sm:px-4">
      {rows.map(({ name, count }) => (
        <li key={name} className="px-2 py-2">
          <span className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-heading">{name}</span>
            <span className="font-bold tabular-nums text-heading">{count}</span>
          </span>
          <span aria-hidden className="mt-2 block h-2 rounded bg-muted">
            {count > 0 && (
              <span
                className="block h-full rounded-r bg-primary"
                style={{ width: `${(count / max) * 100}%` }}
              />
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ProjectGrid({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="px-6 pb-10 pt-6 text-center">
        <p className="text-sm font-semibold text-heading">No projects yet</p>
        <Link
          href="/admin/projects/new"
          className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
        >
          Add your first project
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3 px-4 pb-4 sm:gap-4 sm:px-6 sm:pb-6 md:grid-cols-4">
      {projects.slice(0, 4).map((project) => {
        const isDraft = project.published === false;

        return (
          <li key={project.id} className="min-w-0">
            <Link href={`/admin/projects/${project.id}`} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-xl border border-line bg-secondary">
                <ProjectImage
                  src={project.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={`object-cover object-top ${
                    isDraft ? "opacity-50 grayscale" : ""
                  }`}
                />
              </span>
              <span className="mt-2.5 block truncate text-sm font-semibold text-heading group-hover:text-primary">
                {project.title}
              </span>
              <span className="block truncate text-xs text-paragraph">
                {isDraft ? "Draft" : "Live"} · {project.category}
              </span>
            </Link>
          </li>
        );
      })}

      {projects.length < 4 && (
        <li className="min-w-0">
          <Link
            href="/admin/projects/new"
            className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line text-sm font-semibold text-paragraph transition-colors hover:border-primary hover:text-primary"
          >
            <FiPlus size={20} />
            Add project
          </Link>
        </li>
      )}
    </ul>
  );
}

const shortcuts = [
  { href: "/admin/clients", label: "Manage clients", Icon: FiUsers },
  { href: "/admin/services/new", label: "Add a service", Icon: FiBriefcase },
  { href: "/admin/resume", label: "Update resume", Icon: FiFileText },
  { href: "/admin/settings", label: "Site settings", Icon: FiSettings },
];

/**
 * messages: latest first, or null when they could not be loaded.
 * unread:   number of unread messages, or null when unknown.
 * visitors: result of getVisitorStats().
 */
export default function Overview({
  projects,
  clientCount,
  serviceCount,
  messages,
  unread,
  visitors,
}) {
  const live = projects.filter((project) => project.published !== false).length;
  const drafts = projects.length - live;

  return (
    <div className="mx-auto max-w-6xl space-y-5 sm:space-y-6">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-paragraph">
            {formatDate(new Date(), {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-paragraph">
            {unread
              ? `You have ${plural(unread, "unread message")}.`
              : "Here is how your portfolio looks today."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-card px-4 py-3 text-sm font-semibold text-heading transition-colors hover:border-primary hover:text-primary"
          >
            <FiExternalLink size={16} />
            View site
          </Link>
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-on-primary transition-colors hover:bg-primary-hover"
          >
            <FiPlus size={16} />
            New project
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile
          href="/admin/messages"
          label="Unread"
          value={unread ?? "–"}
          hint={
            unread === null
              ? "Could not load"
              : unread
                ? "Waiting to be read"
                : "All caught up"
          }
          Icon={FiInbox}
          highlight={Boolean(unread)}
        />
        <StatTile
          href="/admin/projects"
          label="Projects"
          value={projects.length}
          hint={
            projects.length === 0
              ? "None yet"
              : drafts
                ? `${live} live, ${plural(drafts, "draft")}`
                : "All live"
          }
          Icon={FiFolder}
        />
        <StatTile
          href="/admin/clients"
          label="Clients"
          value={clientCount}
          hint="Logos on the site"
          Icon={FiUsers}
        />
        <StatTile
          href="/admin/services"
          label="Services"
          value={serviceCount}
          hint="Cards on the site"
          Icon={FiBriefcase}
        />
      </div>

      <VisitorChart stats={visitors} />

      <div className="grid gap-5 sm:gap-6 xl:grid-cols-3">
        <Panel
          title="Latest messages"
          href="/admin/messages"
          linkLabel="Open inbox"
          className="xl:col-span-2"
        >
          <Messages messages={messages} />
        </Panel>

        <Panel title="Projects by category">
          <CategoryBars projects={projects} />
        </Panel>
      </div>

      <Panel title="Your projects" href="/admin/projects" linkLabel="See all">
        <ProjectGrid projects={projects} />
      </Panel>

      <nav
        aria-label="Shortcuts"
        className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
      >
        {shortcuts.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3.5 text-sm font-semibold text-heading transition-colors hover:border-primary hover:text-primary"
          >
            <Icon size={17} className="shrink-0 text-primary" />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
