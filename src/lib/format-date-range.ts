const monthYear = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const monthOnly = new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" });

/** "2024-02" + "2024-07" → "February – July 2024", no end → "February 2024 – Present", no start → "Present" */
export function formatDateRange(start?: string, end?: string) {
  if (!start) return "Present";
  const startDate = new Date(`${start}-01T00:00:00Z`);
  if (!end) return `${monthYear.format(startDate)} – Present`;

  const endDate = new Date(`${end}-01T00:00:00Z`);
  const sameYear = startDate.getUTCFullYear() === endDate.getUTCFullYear();
  const from = sameYear ? monthOnly.format(startDate) : monthYear.format(startDate);
  return `${from} – ${monthYear.format(endDate)}`;
}
