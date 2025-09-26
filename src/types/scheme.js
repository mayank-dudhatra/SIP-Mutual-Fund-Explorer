// src/types/scheme.js

/**
 * NAV entry (daily price)
 * @typedef {Object} NAVEntry
 * @property {string} date - e.g. "2025-09-25"
 * @property {number} nav - NAV value
 */

/**
 * Mutual Fund Scheme metadata
 * @typedef {Object} Scheme
 * @property {string} code - Unique AMFI scheme code
 * @property {string} name - Scheme name (e.g. SBI Bluechip Fund)
 * @property {string} [isin] - Optional ISIN
 * @property {string} [category] - e.g. "Equity", "Debt", "Hybrid"
 * @property {string} [type] - e.g. "Open Ended", "Close Ended"
 * @property {NAVEntry[]} [navHistory] - Optional NAV history
 */

/**
 * Returns (absolute % for given time periods)
 * @typedef {Object} Returns
 * @property {number} oneMonth
 * @property {number} threeMonths
 * @property {number} sixMonths
 * @property {number} oneYear
 * @property {number} [threeYears]
 * @property {number} [fiveYears]
 * @property {number} [cagr] - CAGR if available
 */

/**
 * SIP Calculation input
 * @typedef {Object} SIPInput
 * @property {number} amount - Monthly investment
 * @property {number} duration - In months
 * @property {number} expectedRate - Annual return in %
 */

/**
 * SIP Calculation result
 * @typedef {Object} SIPResult
 * @property {number} investedAmount - Total money invested
 * @property {number} currentValue - Value at end of SIP
 * @property {number} wealthGain - Profit earned
 * @property {number} [xirr] - Approximate XIRR %
 */
