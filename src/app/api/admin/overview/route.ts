import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import {
  getAnttReports,
  getContests,
  getLegalDocs,
  getNews,
  getOfficersData,
  getProcedures,
  getSiteSettings,
  getStorageMode,
} from "@/lib/db";

export const dynamic = "force-dynamic";

async function listGalleryImages(): Promise<string[]> {
  const images: string[] = [];
  const realDir = path.join(process.cwd(), "public", "images", "real");
  const baseDir = path.join(process.cwd(), "public", "images");

  try {
    const realFiles = await fs.readdir(realDir);
    for (const f of realFiles) {
      if (/\.(png|jpe?g|webp|svg)$/i.test(f)) {
        images.push(`/images/real/${f}`);
      }
    }
  } catch {
    // real directory may not exist yet
  }

  try {
    const baseFiles = await fs.readdir(baseDir);
    for (const f of baseFiles) {
      if (/\.(png|jpe?g|webp|svg)$/i.test(f) && !f.includes("dongson") && !f.includes("emblem")) {
        images.push(`/images/${f}`);
      }
    }
  } catch {
    // ignore
  }

  return images;
}

export async function GET() {
  const [news, antt, procedures, legalDocs, officersData, contests, settings, gallery] =
    await Promise.all([
      getNews(),
      getAnttReports(),
      getProcedures(),
      getLegalDocs(),
      getOfficersData(),
      getContests(),
      getSiteSettings(),
      listGalleryImages(),
    ]);

  return NextResponse.json({
    storageMode: getStorageMode(),
    counts: {
      news: news.length,
      anttTotal: antt.length,
      anttPending: antt.filter((r) => r.status !== "Đã xử lý").length,
      anttUrgent: antt.filter((r) => r.urgent && r.status !== "Đã xử lý").length,
      procedures: procedures.length,
      legalDocs: legalDocs.length,
      officers: officersData.officers.length,
      contests: contests.length,
    },
    unitName: settings.unitName,
    gallery,
  });
}
