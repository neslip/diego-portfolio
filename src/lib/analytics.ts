// Google Analytics 4 measurement ID. It is public (it ships in the HTML of every
// page), so it lives in code rather than in environment variables.
export const GA_MEASUREMENT_ID = "G-1WKPQ9PZKL";

// Only load analytics in production builds so development and preview visits
// do not pollute the reports.
export const analyticsEnabled = process.env.NODE_ENV === "production";
