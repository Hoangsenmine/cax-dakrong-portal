import { Suspense } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AnttSubmitClient } from "@/components/pages/AnttSubmitClient";

export default function AnttSubmitPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Hộp thư ANTT trực tuyến", href: "/hop-thu-antt-truc-tuyen" },
          { label: "Gửi phản ánh" },
        ]}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-[#6b7280]">
            Đang tải biểu mẫu gửi phản ánh...
          </div>
        }
      >
        <AnttSubmitClient />
      </Suspense>
    </>
  );
}
