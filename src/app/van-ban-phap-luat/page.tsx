import { Breadcrumb } from "@/components/Breadcrumb";
import { LegalDocsClient } from "@/components/pages/LegalDocsClient";
import { getLegalDocs } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function LegalDocsPage() {
  const docs = await getLegalDocs();
  return (
    <>
      <Breadcrumb items={[{ label: "Văn bản pháp luật" }]} />
      <LegalDocsClient docs={docs} />
    </>
  );
}
