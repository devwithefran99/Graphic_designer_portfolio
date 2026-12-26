import Overview from "@/components/admin/Overview";
import { getVisitorStats } from "@/lib/analytics";
import { listClients } from "@/lib/clients";
import { getDb } from "@/lib/db";
import { listAllProjects } from "@/lib/projects";
import { listServices } from "@/lib/services";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "Overview — Admin",
};

async function loadInbox() {
  try {
    const collection = getDb().collection("messages");

    const [docs, unread] = await Promise.all([
      collection
        .find({ archived: { $ne: true } })
        .sort({ createdAt: -1 })
        .limit(5)
        .toArray(),
      collection.countDocuments({
        read: { $ne: true },
        archived: { $ne: true },
      }),
    ]);

    return {
      unread,
      messages: docs.map((doc) => ({
        id: String(doc._id),
        name: doc.name || "Unknown",
        message: doc.message || "",
        createdAt: doc.createdAt,
        unread: !doc.read,
      })),
    };
  } catch (error) {
    console.error("Could not load messages.", error);
    return { unread: null, messages: null };
  }
}

export default async function AdminOverviewPage() {
  await requireAdmin();

  const [projects, clients, services, inbox, visitors] = await Promise.all([
    listAllProjects(),
    listClients(),
    listServices(),
    loadInbox(),
    getVisitorStats(),
  ]);

  return (
    <Overview
      projects={projects}
      clientCount={clients.length}
      serviceCount={services.length}
      messages={inbox.messages}
      unread={inbox.unread}
      visitors={visitors}
    />
  );
}
