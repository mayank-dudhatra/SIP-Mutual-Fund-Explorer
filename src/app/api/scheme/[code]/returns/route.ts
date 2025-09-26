// src/app/api/scheme/[code]/route.jsx
import { NextResponse } from "next/server";

// Parse MFAPI date (DD-MM-YYYY → Date object in local TZ)
function parseMFDate(d) {
  const [day, month, year] = d.split("-");
  return new Date(Number(year), Number(month) - 1, Number(day));
}

// Find the closest NAV entry <= target date
function findClosest(navHistory, targetDate) {
  for (let entry of navHistory) {
    if (parseMFDate(entry.date) <= targetDate) {
      return entry;
    }
  }
  // If no earlier entry found, return the oldest available
  return navHistory[navHistory.length - 1];
}

function calculateReturns(navHistory, from, to) {
  const startEntry =
    navHistory.find(d => d.date === from) ||
    findClosest(navHistory, parseMFDate(from));

  const endEntry =
    navHistory.find(d => d.date === to) ||
    findClosest(navHistory, parseMFDate(to));

  if (!startEntry || !endEntry) {
    throw new Error("Could not find NAV data for given range");
  }

  const startNAV = startEntry.nav;
  const endNAV = endEntry.nav;

  if (startNAV <= 0) {
    throw new Error("Invalid NAV data");
  }

  const simpleReturn = ((endNAV - startNAV) / startNAV) * 100;

  // ✅ Use getTime() to avoid red underline
  const days =
    (parseMFDate(to).getTime() - parseMFDate(from).getTime()) / (1000 * 60 * 60 * 24);

  const annualizedReturn =
    days > 0
      ? ((Math.pow(endNAV / startNAV, 365 / days) - 1) * 100)
      : null;

  return {
    startDate: from,
    endDate: to,
    startNAV,
    endNAV,
    simpleReturn,
    annualizedReturn,
  };
}

export async function GET(req, { params }) {
  try {
    const { code } = params;
    const url = new URL(req.url);
    const period = url.searchParams.get("period");
    const from = url.searchParams.get("from");
    const to = url.searchParams.get("to");

    // Fetch NAV history
    const res = await fetch(`https://api.mfapi.in/mf/${code}`);
    const scheme = await res.json();

    if (!scheme.data) {
      throw new Error("No NAV data available for this scheme");
    }

    // API gives latest → oldest
    const navHistory = scheme.data.map(d => ({
      date: d.date,
      nav: parseFloat(d.nav),
    }));

    let startDate, endDate;

    if (period) {
      const latest = parseMFDate(navHistory[0].date);
      let past = new Date(latest);

      switch (period) {
        case "1m":
          past.setMonth(past.getMonth() - 1);
          break;
        case "3m":
          past.setMonth(past.getMonth() - 3);
          break;
        case "6m":
          past.setMonth(past.getMonth() - 6);
          break;
        case "1y":
          past.setFullYear(past.getFullYear() - 1);
          break;
        default:
          throw new Error("Invalid period");
      }

      const pastEntry = findClosest(navHistory, past);
      startDate = pastEntry.date;
      endDate = navHistory[0].date; // latest available
    } else if (from && to) {
      startDate = from;
      endDate = to;
    } else {
      throw new Error("Provide either period or from/to");
    }

    const result = calculateReturns(navHistory, startDate, endDate);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
