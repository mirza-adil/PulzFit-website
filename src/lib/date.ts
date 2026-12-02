/** "Updated 15 November 2026" style label for a YYYY-MM-DD date. */
export function formatGuideDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
