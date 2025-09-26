import { NextResponse } from "next/server";

let cachedFunds = [];
let cacheTime = 0;

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") || "1", 10);
    const limit = parseInt(url.searchParams.get("limit") || "50", 10); // 50 funds per page

    // Cache for 12 hours
    const now = Date.now();
    if (!cachedFunds.length || now - cacheTime > 12 * 60 * 60 * 1000) {
      const res = await fetch("https://api.mfapi.in/mf");
      if (!res.ok) {
        throw new Error("Failed to fetch funds");
      }
      cachedFunds = await res.json();
      cacheTime = now;
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedFunds = cachedFunds.slice(start, end);

    return NextResponse.json({
      total: cachedFunds.length,
      page,
      limit,
      funds: paginatedFunds,
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
