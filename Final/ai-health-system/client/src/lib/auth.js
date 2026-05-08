import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const uri = process.env.AUTH_DB_URI || "mongodb://localhost:27017/Auth_db";
const client = new MongoClient(uri);
const db = client.db("Auth_db");

export const auth = betterAuth({
   
     emailAndPassword: { 
    enabled: true, 
  }, 

  database: mongodbAdapter(db, {
    // Optional: if you don't provide a client, database transactions won't be enabled.
    client
  }),
});

