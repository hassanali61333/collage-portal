import { NextResponse } from "next/server";
import { setSeatConfig, getSeatAvailability, updateSeatInDb ,deleteSingleSeatConfig} from "@/controllers/seatsController.js";

export async function POST(req) {
  const result = await setSeatConfig(req);
  return NextResponse.json(
    { success: result.success, message: result.message, data: result.data || null },
    { status: result.status }
  );
}

export async function GET() {
  const result = await getSeatAvailability();
  return NextResponse.json(
    { success: result.success, message: result.message, data: result.data || null },
    {
      status: result.status,
      // NAYA: CDN cache
      headers: {
        "Cache-Control": result.success
          ? "public, s-maxage=10, stale-while-revalidate=30"
          : "no-store",
      },
    }
  );
}

export async function PUT(req) {
  const result = await updateSeatInDb(req);
  return NextResponse.json(
    { success: result.success, message: result.message, data: result.data || null },
    { status: result.status }
  );
}

export async function DELETE(req) {
  const result = await deleteSingleSeatConfig(req);
  return NextResponse.json(
    { success: result.success, message: result.message, data: result.data || null },
    { status: result.status }
  );
}