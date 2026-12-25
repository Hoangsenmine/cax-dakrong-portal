import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="border-b border-[#e5e7eb] bg-[#fefce8]">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-1.5 px-4 py-2.5 text-[13px] sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 font-medium text-[#4b5563] transition hover:text-[#991b1b]"
        >
          <Home className="h-3.5 w-3.5" />
          <span>Trang chủ</span>
        </Link>
        {items.map((item, idx) => (
          <div key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-[#9ca3af]" />
            {item.href ? (
              <Link
                href={item.href}
                className="font-medium text-[#4b5563] transition hover:text-[#991b1b]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="line-clamp-1 font-semibold text-[#991b1b]">{item.label}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
