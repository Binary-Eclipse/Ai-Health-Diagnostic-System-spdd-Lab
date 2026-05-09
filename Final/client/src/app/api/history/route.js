import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { MongoClient, ObjectId } from "mongodb";

let client;

async function getDb() {
  if (!client) {
    // Provide a fallback for build-time evaluation
    const uri = process.env.AUTH_DB_URI || "mongodb://localhost:27017/Auth_db";
    client = new MongoClient(uri);
    await client.connect();
  }
  return client.db("Auth_db");
}

// POST /api/history — save a new diagnosis record
export async function POST(request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const db = await getDb();

    const record = {
      userId: session.user.id,
      symptoms: body.symptoms,
      triage_level: body.triage_level,
      assessment: body.assessment,
      cnn_analysis: body.cnn_analysis || null,
      createdAt: new Date(body.createdAt || Date.now()),
    };

    await db.collection("diagnosis_history").insertOne(record);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("History POST error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// GET /api/history — fetch history for the current user
export async function GET(request) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const db = await getDb();
    const history = await db
      .collection("diagnosis_history")
      .find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    return NextResponse.json({ history });
  } catch (err) {
    console.error("History GET error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
