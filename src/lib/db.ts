import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "portfolio";

// Cache the client across hot reloads in development so we don't open a new
// connection pool on every edit.
declare global {
  var _mongoClient: MongoClient | undefined;
}

export function getMongoClient(): MongoClient {
  if (!uri) {
    throw new Error("MONGODB_URI is missing. Add it to your .env file.");
  }

  if (!global._mongoClient) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 10_000,
    });

    // When connecting fails once (e.g. a slow cold start), the driver leaves
    // the client closed and every later query fails with "Topology is closed"
    // until the server restarts. Connecting again brings the client back.
    client.on("topologyClosed", () => {
      setTimeout(() => client.connect().catch(() => {}), 1_000).unref();
    });

    global._mongoClient = client;
  }

  return global._mongoClient;
}

export function getDb(): Db {
  return getMongoClient().db(dbName);
}
