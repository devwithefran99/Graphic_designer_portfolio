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
    global._mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 10_000,
    });
  }

  return global._mongoClient;
}

export function getDb(): Db {
  return getMongoClient().db(dbName);
}
