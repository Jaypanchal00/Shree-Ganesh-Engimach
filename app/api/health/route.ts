import { NextResponse } from "next/server";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const dbConfigured = isDatabaseConfigured();
  const emailConfigured = Boolean(
    process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASS?.trim()
  );
  const authConfigured = Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
      process.env.ADMIN_PASSWORD?.trim() &&
      process.env.AUTH_SECRET?.trim()
  );

  let dbConnected = false;
  let dbIssue: string | undefined;

  if (dbConfigured) {
    try {
      const conn = await connectDB();
      dbConnected = Boolean(conn);
    } catch (err) {
      dbIssue = err instanceof Error ? err.message : "Database connection failed";
    }
  } else {
    dbIssue = "MONGODB_URI environment variable is missing";
  }

  return NextResponse.json({
    ok: dbConnected || emailConfigured,
    dbConfigured,
    dbConnected,
    emailConfigured,
    authConfigured,
    ...(dbIssue ? { dbIssue } : {}),
  });
}
