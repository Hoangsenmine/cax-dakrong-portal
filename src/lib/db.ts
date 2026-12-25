import fs from "fs/promises";
import path from "path";
import { Pool } from "pg";
import { SITE_CONFIG } from "@/config/site";
import { NEWS_ARTICLES, type NewsArticle } from "@/data/news";
import { PROCEDURES, type ProcedureItem } from "@/data/procedures";
import { LEGAL_DOCUMENTS, type LegalDocument } from "@/data/legalDocs";
import { HAMLETS, OFFICERS, type Officer } from "@/data/officers";
import { CONTESTS, type ContestItem } from "@/data/contests";
import { SEEDED_REPORTS, type AnttReport } from "@/data/antt";

export interface SiteAddress {
  label: string;
  detail: string;
  mapUrl: string;
}

export interface SiteSettings {
  unitName: string;
  unitShortName: string;
  provinceName: string;
  siteTitle: string;
  siteDescription: string;
  slogan: string;
  copyrightYear: number;
  hotline: string;
  hotlineLabel: string;
  hotlineTel: string;
  email: string;
  emailPlaceholderNote: string;
  addresses: SiteAddress[];
  facebookUrl: string;
  facebookLabel: string;
  zaloUrl: string;
  zaloLabel: string;
  dvcQuocGiaUrl: string;
  dvcBoCongAnUrl: string;
  logoPath: string;
  dongsonPatternPath: string;
}

export interface OfficersData {
  hamlets: string[];
  officers: Officer[];
}

export type PortalStoreKey =
  | "site_settings"
  | "news"
  | "procedures"
  | "legal_docs"
  | "officers"
  | "contests"
  | "antt_reports";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  unitName: SITE_CONFIG.unitName,
  unitShortName: SITE_CONFIG.unitShortName,
  provinceName: SITE_CONFIG.provinceName,
  siteTitle: SITE_CONFIG.siteTitle,
  siteDescription: SITE_CONFIG.siteDescription,
  slogan: SITE_CONFIG.slogan,
  copyrightYear: SITE_CONFIG.copyrightYear,
  hotline: SITE_CONFIG.hotline,
  hotlineLabel: SITE_CONFIG.hotlineLabel,
  hotlineTel: SITE_CONFIG.hotlineTel,
  email: SITE_CONFIG.email,
  emailPlaceholderNote: SITE_CONFIG.emailPlaceholderNote,
  addresses: SITE_CONFIG.addresses.map((a) => ({ ...a })),
  facebookUrl: SITE_CONFIG.facebookUrl,
  facebookLabel: SITE_CONFIG.facebookLabel,
  zaloUrl: SITE_CONFIG.zaloUrl,
  zaloLabel: SITE_CONFIG.zaloLabel,
  dvcQuocGiaUrl: SITE_CONFIG.dvcQuocGiaUrl,
  dvcBoCongAnUrl: SITE_CONFIG.dvcBoCongAnUrl,
  logoPath: SITE_CONFIG.logoPath,
  dongsonPatternPath: SITE_CONFIG.dongsonPatternPath,
};

const DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_DB_FILE = path.join(DATA_DIR, "portal-db.json");

let pgPool: Pool | null = null;
let pgInitialized = false;

export function getStorageMode(): "postgresql" | "local-file" {
  return process.env.DATABASE_URL ? "postgresql" : "local-file";
}

function getPool(): Pool {
  if (!pgPool) {
    const connectionString = process.env.DATABASE_URL!;
    const isLocalhost =
      connectionString.includes("localhost") ||
      connectionString.includes("127.0.0.1");
    pgPool = new Pool({
      connectionString,
      ssl: isLocalhost ? undefined : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return pgPool;
}

async function ensurePgTable() {
  if (pgInitialized) return;
  const pool = getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS portal_store (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  pgInitialized = true;
}

async function readLocalStore(): Promise<Partial<Record<PortalStoreKey, unknown>>> {
  try {
    const content = await fs.readFile(LOCAL_DB_FILE, "utf8");
    return JSON.parse(content) as Partial<Record<PortalStoreKey, unknown>>;
  } catch {
    return {};
  }
}

async function writeLocalStore(store: Partial<Record<PortalStoreKey, unknown>>) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpFile = `${LOCAL_DB_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(store, null, 2), "utf8");
  await fs.rename(tmpFile, LOCAL_DB_FILE);
}

function getDefaultValue(key: PortalStoreKey): unknown {
  switch (key) {
    case "site_settings":
      return DEFAULT_SITE_SETTINGS;
    case "news":
      return NEWS_ARTICLES;
    case "procedures":
      return PROCEDURES;
    case "legal_docs":
      return LEGAL_DOCUMENTS;
    case "officers":
      return { hamlets: [...HAMLETS], officers: OFFICERS };
    case "contests":
      return CONTESTS;
    case "antt_reports":
      return SEEDED_REPORTS;
  }
}

async function readStoreValue<T>(key: PortalStoreKey): Promise<T> {
  const fallback = getDefaultValue(key) as T;
  if (process.env.DATABASE_URL) {
    try {
      await ensurePgTable();
      const pool = getPool();
      const res = await pool.query("SELECT value FROM portal_store WHERE key = $1", [key]);
      if (res.rows.length > 0 && res.rows[0].value !== null) {
        return res.rows[0].value as T;
      }
      // Seed default value on first read
      await pool.query(
        `INSERT INTO portal_store (key, value, updated_at)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (key) DO NOTHING`,
        [key, JSON.stringify(fallback)]
      );
      return fallback;
    } catch (err) {
      console.error(`[db] PostgreSQL read error for "${key}", using fallback:`, err);
      return fallback;
    }
  }

  const local = await readLocalStore();
  if (local[key] !== undefined) {
    return local[key] as T;
  }
  return fallback;
}

async function writeStoreValue<T>(key: PortalStoreKey, value: T): Promise<void> {
  if (process.env.DATABASE_URL) {
    await ensurePgTable();
    const pool = getPool();
    await pool.query(
      `INSERT INTO portal_store (key, value, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
      [key, JSON.stringify(value)]
    );
    return;
  }

  const local = await readLocalStore();
  local[key] = value;
  await writeLocalStore(local);
}

// Typed Accessors
export async function getSiteSettings(): Promise<SiteSettings> {
  const saved = await readStoreValue<Partial<SiteSettings>>("site_settings");
  return { ...DEFAULT_SITE_SETTINGS, ...saved };
}
export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  await writeStoreValue("site_settings", settings);
}

export async function getNews(): Promise<NewsArticle[]> {
  return readStoreValue<NewsArticle[]>("news");
}
export async function saveNews(articles: NewsArticle[]): Promise<void> {
  await writeStoreValue("news", articles);
}

export async function getProcedures(): Promise<ProcedureItem[]> {
  return readStoreValue<ProcedureItem[]>("procedures");
}
export async function saveProcedures(items: ProcedureItem[]): Promise<void> {
  await writeStoreValue("procedures", items);
}

export async function getLegalDocs(): Promise<LegalDocument[]> {
  return readStoreValue<LegalDocument[]>("legal_docs");
}
export async function saveLegalDocs(docs: LegalDocument[]): Promise<void> {
  await writeStoreValue("legal_docs", docs);
}

export async function getOfficersData(): Promise<OfficersData> {
  return readStoreValue<OfficersData>("officers");
}
export async function saveOfficersData(data: OfficersData): Promise<void> {
  await writeStoreValue("officers", data);
}

export async function getContests(): Promise<ContestItem[]> {
  return readStoreValue<ContestItem[]>("contests");
}
export async function saveContests(contests: ContestItem[]): Promise<void> {
  await writeStoreValue("contests", contests);
}

export async function getAnttReports(): Promise<AnttReport[]> {
  return readStoreValue<AnttReport[]>("antt_reports");
}
export async function saveAnttReports(reports: AnttReport[]): Promise<void> {
  await writeStoreValue("antt_reports", reports);
}

export function slugifyVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}
