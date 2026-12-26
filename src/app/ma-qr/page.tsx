import { Breadcrumb } from "@/components/Breadcrumb";
import { QrHubClient } from "@/components/pages/QrHubClient";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function QrPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <div className="no-print">
        <Breadcrumb items={[{ label: "Mã QR truy cập nhanh" }]} />
      </div>
      <QrHubClient settings={settings} />
    </>
  );
}
