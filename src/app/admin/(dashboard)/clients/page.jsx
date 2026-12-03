import Link from "next/link";
import {
  FiArrowDown,
  FiArrowUp,
  FiExternalLink,
  FiImage,
  FiTrash2,
} from "react-icons/fi";
import { listClients } from "@/lib/clients";
import { requireAdmin } from "@/lib/session";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";
import ClientForm from "@/components/admin/ClientForm";
import { deleteClient, setClientRow } from "./actions";

export const metadata = {
  title: "Clients — Admin",
};

function RowBadge({ row }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
      {row === 1 ? <FiArrowUp size={11} /> : <FiArrowDown size={11} />}
      {row === 1 ? "Top" : "Bottom"}
    </span>
  );
}

function ClientCard({ client }) {
  return (
    <article className="flex gap-4 rounded-2xl border border-line bg-card p-4">
      <div className="grid h-20 w-24 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-white p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-heading">
              {client.name}
            </h3>
            <p className="truncate text-xs text-paragraph/70">
              {client.sector || "No sector"}
            </p>
          </div>
          <RowBadge row={client.row} />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-line bg-page p-0.5">
            {[1, 2].map((row) => {
              const active = client.row === row;

              return (
                <form key={row} action={setClientRow}>
                  <input type="hidden" name="id" value={client.id} />
                  <input type="hidden" name="row" value={row} />
                  <button
                    type="submit"
                    disabled={active}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? "bg-primary text-on-primary"
                        : "text-paragraph hover:text-primary disabled:opacity-60"
                    }`}
                  >
                    {row === 1 ? "Top" : "Bottom"}
                  </button>
                </form>
              );
            })}
          </div>

          {client.href && (
            <a
              href={client.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${client.name} website`}
              className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-page text-paragraph transition-colors hover:border-primary/40 hover:text-primary"
            >
              <FiExternalLink size={13} />
            </a>
          )}

          <form action={deleteClient}>
            <input type="hidden" name="id" value={client.id} />
            <ConfirmSubmit
              message={`Delete the ${client.name} logo? It will disappear from the site.`}
              className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-page text-paragraph transition-colors hover:border-red-400/40 hover:text-red-500"
            >
              <FiTrash2 size={13} />
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </article>
  );
}

function RowSection({ title, hint, row, clients }) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-bold text-heading">
            {row === 1 ? <FiArrowUp size={14} /> : <FiArrowDown size={14} />}
            {title}
          </h2>
          <p className="text-xs text-paragraph/70">{hint}</p>
        </div>
        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold tabular-nums text-primary">
          {String(clients.length).padStart(2, "0")}
        </span>
      </div>

      {clients.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {clients.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-line bg-card p-6 text-center text-sm text-paragraph">
          No logos in this row yet.
        </p>
      )}
    </section>
  );
}

export default async function ClientsPage() {
  await requireAdmin();

  const clients = await listClients();
  const top = clients.filter((client) => client.row === 1);
  const bottom = clients.filter((client) => client.row === 2);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-heading">
            Clients
          </h1>
          <p className="mt-1 text-sm text-paragraph">
            {clients.length} logo{clients.length === 1 ? "" : "s"} in the
            &ldquo;Worked With&rdquo; section. Top row: {top.length} · Bottom
            row: {bottom.length}.
          </p>
        </div>

        <Link
          href="/#clients"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-primary/40 hover:text-primary"
        >
          <FiImage size={15} />
          View section
        </Link>
      </div>

      <ClientForm />

      {clients.length === 0 && (
        <p className="rounded-2xl border border-dashed border-line bg-card p-8 text-center text-sm text-paragraph">
          No logos yet. Add your first one with the form above.
        </p>
      )}

      <RowSection
        row={1}
        title="Top row"
        hint="Scrolls to the left, above the divider."
        clients={top}
      />

      <RowSection
        row={2}
        title="Bottom row"
        hint="Scrolls to the right, below the divider."
        clients={bottom}
      />
    </div>
  );
}
