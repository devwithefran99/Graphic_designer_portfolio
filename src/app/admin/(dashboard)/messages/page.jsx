import {
  FiArchive,
  FiCheckCircle,
  FiInbox,
  FiMail,
  FiRotateCcw,
  FiTrash2,
} from "react-icons/fi";
import { TIME_ZONE } from "@/lib/analytics";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";
import {
  deleteMessage,
  setMessageArchived,
  setMessageRead,
} from "./actions";

export const metadata = {
  title: "Messages — Admin",
};

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString("en-GB", {
    timeZone: TIME_ZONE,
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function MessagesPage() {
  await requireAdmin();

  let messages = [];

  try {
    messages = await getDb()
      .collection("messages")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
  } catch (error) {
    console.error("Could not load messages.", error);
    throw error;
  }

  const unread = messages.filter((m) => !m.read && !m.archived).length;

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-heading">
          Messages
        </h1>
        <p className="mt-1 text-sm text-paragraph">
          {messages.length} total · {unread} unread
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-card p-10 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
            <FiInbox size={24} />
          </span>
          <h2 className="mt-4 text-lg font-bold text-heading">Inbox is empty</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-paragraph">
            Messages submitted through the contact form will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => {
            const isUnread = !message.read && !message.archived;

            return (
              <article
                key={String(message._id)}
                className={`rounded-2xl border bg-card p-5 ${
                  isUnread ? "border-primary/40" : "border-line"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-bold text-heading">
                        {message.name}
                      </h2>

                      {isUnread && (
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                          New
                        </span>
                      )}

                      {message.archived && (
                        <span className="rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-paragraph">
                          Archived
                        </span>
                      )}
                    </div>

                    <a
                      href={`mailto:${message.email}`}
                      className="mt-1 inline-flex items-center gap-1.5 text-xs text-paragraph hover:text-primary"
                    >
                      <FiMail size={12} />
                      {message.email}
                    </a>
                  </div>

                  <time className="text-[11px] text-paragraph/70">
                    {formatDate(message.createdAt)}
                  </time>
                </div>

                {message.projectType && (
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    {message.projectType}
                  </p>
                )}

                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-paragraph">
                  {message.message}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <form action={setMessageRead}>
                    <input type="hidden" name="id" value={String(message._id)} />
                    <input
                      type="hidden"
                      name="read"
                      value={message.read ? "0" : "1"}
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-page px-3 py-1.5 text-xs font-semibold text-heading hover:border-primary/40 hover:text-primary"
                    >
                      <FiCheckCircle size={13} />
                      {message.read ? "Mark unread" : "Mark read"}
                    </button>
                  </form>

                  <form action={setMessageArchived}>
                    <input type="hidden" name="id" value={String(message._id)} />
                    <input
                      type="hidden"
                      name="archived"
                      value={message.archived ? "0" : "1"}
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-page px-3 py-1.5 text-xs font-semibold text-heading hover:border-primary/40 hover:text-primary"
                    >
                      {message.archived ? (
                        <>
                          <FiRotateCcw size={13} />
                          Restore
                        </>
                      ) : (
                        <>
                          <FiArchive size={13} />
                          Archive
                        </>
                      )}
                    </button>
                  </form>

                  <form action={deleteMessage}>
                    <input type="hidden" name="id" value={String(message._id)} />
                    <ConfirmSubmit
                      message={`Delete the message from ${message.name}?`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-page px-3 py-1.5 text-xs font-semibold text-paragraph hover:border-red-400/40 hover:text-red-500"
                    >
                      <FiTrash2 size={13} />
                      Delete
                    </ConfirmSubmit>
                  </form>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
