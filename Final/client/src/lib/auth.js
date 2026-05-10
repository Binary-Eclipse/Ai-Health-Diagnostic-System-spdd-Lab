import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const uri = process.env.AUTH_DB_URI || "mongodb://localhost:27017/Auth_db";
const client = new MongoClient(uri);
const db = client.db("Auth_db");

export const auth = betterAuth({
  trustedOrigins: [
    "https://*.app.github.dev",
    process.env.BETTER_AUTH_URL
  ].filter(Boolean), // Filter out undefined values
  emailAndPassword: { 
    enabled: true, 
  }, 

  database: mongodbAdapter(db, {
    // Disabled transactions by not providing the client, to avoid "Transaction numbers are only allowed on a replica set member" error.
  }),
});

