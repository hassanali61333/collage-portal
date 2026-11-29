import mongoose from "mongoose";

let cached = global.mongooseCache;
if (!cached) cached = global.mongooseCache = { promise: null };

export default async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  if (!cached.promise || mongoose.connection.readyState === 0) {
    cached.promise = mongoose
      .connect(process.env.MONGODB_URL)
      .then(() => console.log("MongoDB connected"))
      .catch((err) => {
        cached.promise = null; // agli request dobara koshish kare
        throw err;
      });
  }

  await cached.promise;
}