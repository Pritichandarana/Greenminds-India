const BADGE_COLORS: Record<string, string> = {
  PUBLISHED: "green",
  ACTIVE: "green",
  RESOLVED: "green",
  SUBSCRIBED: "green",
  DRAFT: "blue",
  NEW: "blue",
  SCHEDULED: "amber",
  IN_PROGRESS: "amber",
  ARCHIVED: "gray",
  UNSUBSCRIBED: "gray",
  INACTIVE: "gray",
  BOUNCED: "amber",
  SPAM: "red",
};

export default function StatusBadge({ status }: { status: string }) {
  const color = BADGE_COLORS[status] ?? "gray";
  const label = status.replaceAll("_", " ");
  return <span className={`adm-badge adm-badge-${color}`}>{label}</span>;
}
