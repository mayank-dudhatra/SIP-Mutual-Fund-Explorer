// src/lib/utils.js

// ✅ Format a date into DD-MM-YYYY
export function formatDate(date) {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
}

// ✅ Format currency (Indian Rupees style)
export function formatCurrency(value, currency = "INR") {
  // Check for null, undefined, NaN, Infinity
  if (value == null || !isFinite(value)) {
    return "₹0.00"; 
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

// ✅ Convert a number to percentage with 2 decimals
export function formatPercent(value) {
  // Check for null, undefined, NaN, Infinity
  if (value == null || !isFinite(value)) {
    return "-"; 
  }
  return `${value.toFixed(2)}%`;
}

// ✅ Calculate CAGR (Compound Annual Growth Rate)
export function calculateCAGR(startValue, endValue, years) {
  if (startValue <= 0 || years <= 0) return 0;
  return (Math.pow(endValue / startValue, 1 / years) - 1) * 100;
}

// ✅ Helper: generate a random ID (useful for charts, keys, etc.)
export function generateId(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).substring(2, 9)}`;
}