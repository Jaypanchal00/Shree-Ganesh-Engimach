import mongoose from "mongoose";

declare global {
  var _mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cached = global._mongooseCache || { conn: null, promise: null };
global._mongooseCache = cached;

export function isDatabaseConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim() || "";
  if (!uri) return false;
  if (uri.includes("REPLACE_WITH_") || uri.includes("<db_password>")) {
    return false;
  }
  return true;
}

export async function connectDB(): Promise<typeof mongoose | null> {
  if (!isDatabaseConfigured()) {
    return null;
  }
  const uri = process.env.MONGODB_URI!.trim();

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
        socketTimeoutMS: 8000,
      })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
