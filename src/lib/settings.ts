import "server-only";
import { db } from "@/lib/db";

/** Reads all site settings as a key/value record. */
export async function getAllSettings(): Promise<Record<string, string>> {
  const rows = await db.siteSetting.findMany();
  const out: Record<string, string> = {};
  for (const row of rows) out[row.key] = row.value;
  return out;
}

/** Persists a set of settings keys inside one transaction. */
export async function saveSettings(values: Record<string, string>): Promise<void> {
  await db.$transaction(
    Object.entries(values).map(([key, value]) =>
      db.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } })
    )
  );
}

export interface TrustStat {
  label: string;
  value: string;
}

export function parseTrustStats(raw: string | undefined): TrustStat[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is TrustStat =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as TrustStat).label === "string" &&
        typeof (item as TrustStat).value === "string"
    );
  } catch {
    return [];
  }
}
