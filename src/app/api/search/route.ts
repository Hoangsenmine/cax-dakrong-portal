import { NextRequest, NextResponse } from "next/server";
import {
  getContests,
  getLegalDocs,
  getNews,
  getOfficersData,
  getProcedures,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  if (!q) {
    return NextResponse.json({
      news: [],
      procedures: [],
      legalDocs: [],
      officers: [],
      contests: [],
      total: 0,
    });
  }

  const [allNews, allProcedures, allLegal, officersData, allContests] = await Promise.all([
    getNews(),
    getProcedures(),
    getLegalDocs(),
    getOfficersData(),
    getContests(),
  ]);

  const news = allNews
    .filter((a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q))
    .slice(0, 5);
  const procedures = allProcedures
    .filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.domainLabel.toLowerCase().includes(q)
    )
    .slice(0, 4);
  const legalDocs = allLegal
    .filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.number.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q)
    )
    .slice(0, 4);
  const officers = officersData.officers
    .filter(
      (o) =>
        o.fullName.toLowerCase().includes(q) ||
        o.area.toLowerCase().includes(q) ||
        o.position.toLowerCase().includes(q) ||
        o.note.toLowerCase().includes(q)
    )
    .slice(0, 4);
  const contests = allContests
    .filter((c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
    .slice(0, 3);

  return NextResponse.json({
    news,
    procedures,
    legalDocs,
    officers,
    contests,
    total: news.length + procedures.length + legalDocs.length + officers.length + contests.length,
  });
}
