import { Breadcrumb } from "@/components/Breadcrumb";
import { ContestsClient } from "@/components/pages/ContestsClient";
import { getContests } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ContestsPage() {
  const contests = await getContests();
  return (
    <>
      <Breadcrumb items={[{ label: "Cuộc thi" }]} />
      <ContestsClient contests={contests} />
    </>
  );
}
