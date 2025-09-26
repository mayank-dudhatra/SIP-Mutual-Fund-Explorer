// src/lib/sipCalculator.js
import { differenceInDays, parseISO } from "date-fns";

// Parse MFAPI date (DD-MM-YYYY → Date object)
function parseMFDate(d) {
  const [day, month, year] = d.split("-");
  // JS Date uses 0-indexed month (0 = Jan, 11 = Dec)
  return new Date(Number(year), Number(month) - 1, Number(day));
}

/**
 * Find nearest NAV <= given date
 */
function findNearestNAV(navHistory, targetDate) {
  // Convert targetDate (YYYY-MM-DD from form) to Date object
  const target = parseISO(targetDate);
  
  for (let entry of navHistory) {
    // Use the dedicated parser for the NAV date format (DD-MM-YYYY)
    const entryDate = parseMFDate(entry.date);
    
    if (entryDate <= target && entry.nav > 0) {
      return entry;
    }
  }
  return null;
}

/**
 * SIP Calculator
 * input: {
 * amount: number,
 * from: string (YYYY-MM-DD),
 * to: string (YYYY-MM-DD),
 * navHistory: [{ date: string, nav: number }]
 * }
 */
export function calculateSIP(input) {
  const { amount, from, to, navHistory } = input;

  // Throw a clear error if no NAV history is available
  if (!navHistory || navHistory.length === 0) {
    throw new Error("No NAV history available for this scheme or period.");
  }

  let totalInvested = 0;
  let totalUnits = 0;
  let timeline = [];

  // These inputs (from, to) are safe ISO dates (YYYY-MM-DD)
  let start = parseISO(from);
  let end = parseISO(to);

  let current = new Date(start);

  while (current <= end) {
    const isoDate = current.toISOString().split("T")[0];
    const navEntry = findNearestNAV(navHistory, isoDate);

    if (navEntry) {
      const units = amount / navEntry.nav;
      totalUnits += units;
      totalInvested += amount;
      timeline.push({ date: isoDate, value: totalUnits * navEntry.nav });
    }

    // move to next month
    current.setMonth(current.getMonth() + 1);
  }

  const latestNAV = navHistory[0]; // navHistory is usually sorted latest → oldest
  const currentValue = totalUnits * latestNAV.nav;

  // Calculate new data points
  const gainLoss = currentValue - totalInvested;
  const days = differenceInDays(end, start);
  const years = days / 365;

  // Return zeroed results if no investment was possible
  if (totalInvested === 0) {
    return {
      totalInvested: 0,
      totalUnits: 0,
      currentValue: 0,
      gainLoss: 0,
      absoluteReturn: 0,
      annualizedReturn: 0,
      periodDays: 0,
      periodYears: 0,
      endNAVDate: latestNAV.date,
      endNAVValue: latestNAV.nav,
      timeline: [],
    };
  }

  const absoluteReturn = ((currentValue - totalInvested) / totalInvested) * 100;
  const annualizedReturn =
    years > 0 ? (Math.pow(currentValue / totalInvested, 1 / years) - 1) * 100 : 0;

  return {
    totalInvested,
    totalUnits,
    currentValue,
    gainLoss, // <-- NEW FIELD
    absoluteReturn,
    annualizedReturn,
    periodDays: days,    // <-- NEW FIELD
    periodYears: years,  // <-- NEW FIELD
    endNAVDate: latestNAV.date, // <-- NEW FIELD (DD-MM-YYYY)
    endNAVValue: latestNAV.nav,  // <-- NEW FIELD
    timeline,
  };
}