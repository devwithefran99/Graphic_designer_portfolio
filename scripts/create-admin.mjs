/**
 * Create (or promote) the admin account.
 *
 * Usage:
 *   npm run db:create-admin -- admin@example.com "a-strong-password"
 *
 * Or put ADMIN_EMAIL / ADMIN_PASSWORD in .env and run:
 *   npm run db:create-admin
 *
 * Public sign-up is disabled, so this is the only way to create an admin.
 */
import { MongoClient } from "mongodb";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin } from "better-auth/plugins";

const dbName = process.env.MONGODB_DB || "portfolio";

async function main() {
  const email = (process.argv[2] || process.env.ADMIN_EMAIL || "")
    .trim()
    .toLowerCase();
  const password = process.argv[3] || process.env.ADMIN_PASSWORD || "";

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Add it to .env first.");
  }

  if (!email.includes("@")) {
    throw new Error(
      'Pass an admin email: npm run db:create-admin -- admin@example.com "password"'
    );
  }

  if (password.length < 10) {
    throw new Error("The password must be at least 10 characters.");
  }

  const client = new MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10_000,
  });

  try {
    const db = client.db(dbName);

    const auth = betterAuth({
      database: mongodbAdapter(db, { client }),
      emailAndPassword: {
        enabled: true,
        minPasswordLength: 10,
      },
      plugins: [admin()],
    });

    const users = db.collection("user");
    const existing = await users.findOne({ email });

    if (existing) {
      await users.updateOne(
        { _id: existing._id },
        { $set: { role: "admin", emailVerified: true, updatedAt: new Date() } }
      );
      console.log(`Promoted existing user to admin: ${email}`);
    } else {
      await auth.api.signUpEmail({
        body: { email, password, name: "Admin" },
      });

      await users.updateOne(
        { email },
        { $set: { role: "admin", emailVerified: true } }
      );
      console.log(`Created admin: ${email}`);
    }
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("Could not create admin:", error.message);
  process.exit(1);
});
