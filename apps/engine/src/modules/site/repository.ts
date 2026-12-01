import { query } from "@/infra/database";
import type { SiteEntry, SiteEntryRow } from "./types";
import { mapEntryRow } from "./utils";

const columns = "key, data, updated_at";

export async function findAll(): Promise<SiteEntry[]> {
  const rows = await query<SiteEntryRow>(`select ${columns} from site_entries order by key`);

  return rows.map(mapEntryRow);
}

export async function findByKeys(keys: string[]): Promise<SiteEntry[]> {
  const rows = await query<SiteEntryRow>(
    `select ${columns} from site_entries where key = any($1::text[]) order by key`,
    [keys],
  );

  return rows.map(mapEntryRow);
}

export async function findByKey(key: string): Promise<SiteEntry | null> {
  const rows = await query<SiteEntryRow>(`select ${columns} from site_entries where key = $1`, [key]);

  return rows[0] ? mapEntryRow(rows[0]) : null;
}
