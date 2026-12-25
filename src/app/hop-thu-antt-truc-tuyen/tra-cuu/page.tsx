import { Suspense } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AnttLookupClient } from "@/components/pages/AnttLookupClient";

export default function AnttLookupPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Hộp thư ANTT trực tuyến", href: "/hop-thu-antt-truc-tuyen" },
          { label: "Tra cứu kết quả" },
        ]}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-[#6b7280]">
            Đang tải công cụ tra cứu...
          </div>
        }
      >
        <AnttLookupClient />
      </Suspense>
    </>
  );
}
