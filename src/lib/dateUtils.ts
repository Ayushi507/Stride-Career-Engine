export function formatRelativeAge(
  postedAtStr?: string | null,
  fallbackDateStr?: string | null,
  currentMs: number = Date.now()
): string {
  const candidate = postedAtStr
    ? { value: postedAtStr, label: "Posted" }
    : fallbackDateStr
      ? { value: fallbackDateStr, label: "First seen" }
      : null;
  if (!candidate) return "Date unavailable";
  const timestamp = new Date(candidate.value).getTime();
  if (!Number.isFinite(timestamp) || timestamp <= 0) return "Date unavailable";
  const diff = Math.max(0, currentMs - timestamp);
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return `${candidate.label} just now`;
  if (minutes < 60) return `${candidate.label} ${minutes}m ago`;
  if (hours < 24) return `${candidate.label} ${hours}h ago`;
  if (days === 1) return `${candidate.label} 1d ago`;
  return `${candidate.label} ${days}d ago`;
}
