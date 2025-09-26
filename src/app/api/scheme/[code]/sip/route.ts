import { NextResponse } from "next/server";
import { getScheme } from "../../../../../lib/api";
import { calculateSIP } from "../../../../../lib/sipCalculator";

export async function POST(req, { params }) {
  try {
    const { code } = params;
    const body = await req.json();

    // fetch scheme details
    const scheme = await getScheme(code);
    if (!scheme || !scheme.data) {
      return NextResponse.json(
        { error: "Scheme not found or no NAV data" },
        { status: 404 }
      );
    }

    // transform NAV history
    const navHistory = scheme.data.map((d) => ({
      date: d.date, // stays as DD-MM-YYYY from API
      nav: parseFloat(d.nav),
    }));

    // calculate SIP returns
    const result = calculateSIP({
      ...body, // amount, frequency, from, to
      navHistory,
    });

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
