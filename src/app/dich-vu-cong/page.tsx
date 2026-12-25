import {
  Building2,
  Car,
  CreditCard,
  ExternalLink,
  FileWarning,
  Flame,
  Globe,
  Home,
  Shield,
  ShieldAlert,
  Stamp,
} from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PUBLIC_SERVICES, type PublicServiceItem } from "@/data/publicServices";

const ICON_MAP: Record<PublicServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  Home,
  CreditCard,
  Car,
  Flame,
  Globe,
  ShieldAlert,
  Building2,
  Stamp,
  FileWarning,
};

export default function PublicServicesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Dịch vụ công trực tuyến" }]} />

      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef2f2] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#991b1b]">
            <Shield className="h-3.5 w-3.5" />
            Cổng dịch vụ công trực tuyến
          </span>
          <h1 className="mt-3 text-2xl font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-3xl">
            HỆ THỐNG DỊCH VỤ CÔNG TRỰC TUYẾN BỘ CÔNG AN
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#4b5563]">
            Chọn lĩnh vực cần thực hiện để chuyển trực tiếp tới Cổng Dịch vụ công Bộ Công an hoặc
            Cổng Dịch vụ công Quốc gia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PUBLIC_SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <a
                key={service.id}
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${service.gradient} p-6 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl`}
              >
                <div className="dongson-overlay pointer-events-none absolute inset-0 opacity-30" />
                <div className="relative z-10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 text-[#991b1b] shadow-sm transition group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-lg font-extrabold leading-snug text-white">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#fde047] group-hover:underline">
                  <span>NỘP HỒ SƠ TRỰC TUYẾN</span>
                  <ExternalLink className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
