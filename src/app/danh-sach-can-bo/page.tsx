import { Breadcrumb } from "@/components/Breadcrumb";
import { OfficersClient } from "@/components/pages/OfficersClient";
import { getOfficersData } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function OfficersPage() {
  const data = await getOfficersData();
  return (
    <>
      <Breadcrumb items={[{ label: "Danh sách cán bộ" }]} />
      <OfficersClient hamlets={data.hamlets} officers={data.officers} />
    </>
  );
}
