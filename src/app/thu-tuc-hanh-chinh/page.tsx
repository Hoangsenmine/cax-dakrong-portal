import { Breadcrumb } from "@/components/Breadcrumb";
import { ProceduresClient } from "@/components/pages/ProceduresClient";
import { getProcedures } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ProceduresPage() {
  const procedures = await getProcedures();
  return (
    <>
      <Breadcrumb items={[{ label: "Thủ tục hành chính" }]} />
      <ProceduresClient procedures={procedures} />
    </>
  );
}
