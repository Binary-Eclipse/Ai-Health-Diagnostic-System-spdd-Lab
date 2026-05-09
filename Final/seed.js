/**
 * Database Seed Script for AI Health Diagnostic System
 * 
 * This script creates default demo accounts and populates their dashboard with initial demo data.
 * It uses the local Next.js API to register the user so that password hashing is handled correctly by better-auth,
 * and then directly inserts dummy diagnosis history into MongoDB.
 * 
 * Usage:
 * 1. Ensure the docker containers are running (docker-compose up -d)
 * 2. Run this script using Node.js: node seed.js
 */

const { MongoClient } = require("mongodb");

const DEMO_ACCOUNTS = [
  {
    email: "test1@example.com",
    name: "Test User 1",
    password: "password123",
  },
  {
    email: "test2@example.com",
    name: "Test User 2",
    password: "password123",
  }
];

const DEMO_HISTORY = [
  {
    triage_level: "Stable",
    assessment: "The patient is experiencing mild seasonal allergies. Recommended over-the-counter antihistamines and rest.",
    cnn_analysis: null,
    createdAt: new Date(Date.now() - 86400000 * 2) // 2 days ago
  },
  {
    triage_level: "Urgent",
    assessment: "Patient shows signs of severe dehydration and high fever. Requires immediate oral rehydration therapy and monitoring.",
    cnn_analysis: { confidence: 0.88 },
    createdAt: new Date(Date.now() - 86400000 * 5) // 5 days ago
  }
];

async function seedDatabase() {
  console.log("Starting DB Seed Process...");
  
  // 1. Connect to MongoDB
  const uri = process.env.AUTH_DB_URI || "mongodb://localhost:27017/Auth_db";
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log("Connected to MongoDB.");
    const db = client.db("Auth_db");

    // 2. Create users via API so better-auth handles passwords
    for (const account of DEMO_ACCOUNTS) {
      console.log(`Registering ${account.email}...`);
      try {
        const res = await fetch("http://localhost:3000/api/auth/sign-up/email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: account.email,
            password: account.password,
            name: account.name,
          })
        });
        
        if (res.ok) {
          console.log(`Successfully created account: ${account.email}`);
        } else {
          const err = await res.text();
          console.log(`Note: Account ${account.email} might already exist or failed. (${err})`);
        }
      } catch (e) {
        console.error(`Failed to reach Auth API. Is the frontend running on port 3000?`, e.message);
        console.log("We will just insert the demo history anyway. Ensure you create the user manually with the same email if it failed.");
      }

      // 3. Find the user ID in MongoDB to attach history
      const userRecord = await db.collection("user").findOne({ email: account.email });
      
      if (userRecord) {
        // Clear old demo history for this user
        await db.collection("diagnosis_history").deleteMany({ userId: userRecord.id });
        
        // Insert new demo history
        const historyToInsert = DEMO_HISTORY.map(record => ({
          ...record,
          userId: userRecord.id, // Associate with the newly created user
        }));

        await db.collection("diagnosis_history").insertMany(historyToInsert);
        console.log(`Inserted demo diagnosis history for ${account.email}`);
      } else {
        console.log(`Could not find user record for ${account.email} in MongoDB to attach history.`);
      }
    }

    console.log("\n✅ Database Seeding Complete!");
    console.log("You can now login with:");
    console.table(DEMO_ACCOUNTS.map(a => ({ Email: a.email, Password: a.password })));

  } catch (err) {
    console.error("Database seeding failed:", err);
  } finally {
    await client.close();
  }
}

seedDatabase();
