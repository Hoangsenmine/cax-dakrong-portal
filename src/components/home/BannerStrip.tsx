import Link from "next/link";
import type { SiteSettings } from "@/lib/db";

interface RealBannerProps {
  src: string;
  alt: string;
  sourceLabel: string;
  href: string;
  external?: boolean;
  bg?: string;
}

function RealBannerCard({
  src,
  alt,
  sourceLabel,
  href,
  external = false,
  bg = "bg-white",
}: RealBannerProps) {
  const inner = (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#e5e7eb] ${bg} shadow-sm transition hover:-translate-y-0.5 hover:border-[#991b1b]/50 hover:shadow-md`}
    >
      <img
        src={src}
        alt={alt}
        className="h-[108px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] sm:h-[124px]"
      />
      <span className="absolute bottom-1.5 right-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-[1px]">
        Nguồn: {sourceLabel}
      </span>
    </div>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className="block">
      {inner}
    </Link>
  );
}

export function BannerStripOne() {
  return (
    <section
      aria-label="Banner tuyên truyền Bộ Công an"
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      <RealBannerCard
        src="/images/banners/phong-trao-3-nhat.jpg"
        alt="Phong trào thi đua Ba nhất: Kỷ luật nhất - Trung thành nhất - Gần dân nhất"
        sourceLabel="bocongan.gov.vn"
        href="https://bocongan.gov.vn"
        external
      />
      <RealBannerCard
        src="/images/banners/xa-vung-manh-bam-co-so.png"
        alt="Xã vững mạnh, bám cơ sở - Lực lượng Công an xã"
        sourceLabel="bocongan.gov.vn"
        href="/tin-tuc?category=ACTIVITIES"
      />
    </section>
  );
}

export function BannerStripTwo() {
  return (
    <section
      aria-label="Banner chuyển đổi số và thi đua"
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      <RealBannerCard
        src="/images/banners/khcn-chuyen-doi-so.png"
        alt="Phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số"
        sourceLabel="bocongan.gov.vn"
        href="/dich-vu-cong"
      />
      <RealBannerCard
        src="/images/banners/quangtri-s.jpg"
        alt="Hướng dẫn tải và cài đặt ứng dụng công dân số tỉnh Quảng Trị (QuangTri-S)"
        sourceLabel="congan.quangtri.gov.vn"
        href="https://congan.quangtri.gov.vn"
        external
      />
      <RealBannerCard
        src="/images/banners/cuoc-thi-phap-luat.jpg"
        alt="Cuộc thi trực tuyến tìm hiểu Hiến pháp và pháp luật"
        sourceLabel="bocongan.gov.vn"
        href="/cuoc-thi"
      />
    </section>
  );
}

export function BannerStripThree() {
  return (
    <section
      aria-label="Banner hướng dẫn pháp luật và phòng chống tội phạm"
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
    >
      <RealBannerCard
        src="/images/banners/huong-dan-to-giac.png"
        alt="Hướng dẫn tố giác, báo tin về tội phạm, kiến nghị khởi tố"
        sourceLabel="bocongan.gov.vn"
        href="/hop-thu-antt-truc-tuyen/gui"
      />
      <RealBannerCard
        src="/images/banners/so-tay-xuat-nhap-canh.jpg"
        alt="Sổ tay pháp luật về nhập cảnh, xuất cảnh, cư trú"
        sourceLabel="congan.quangtri.gov.vn"
        href="/thu-tuc-hanh-chinh"
      />
    </section>
  );
}

export function BannerStripFour({ settings }: { settings: SiteSettings }) {
  return (
    <section
      aria-label="Banner tuyên truyền PCCC, cán bộ cơ sở và kết nối nhân dân"
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      <RealBannerCard
        src="/images/banners/tuyen-truyen-pccc.jpg"
        alt="Công an tỉnh Quảng Trị - Số điện thoại giải đáp về PCCC và CNCH"
        sourceLabel="congan.quangtri.gov.vn"
        href="/thu-tuc-hanh-chinh"
      />
      <RealBannerCard
        src="/images/banners/nguoi-tot-viec-tot.webp"
        alt="Gương người tốt việc tốt trong lực lượng Công an nhân dân"
        sourceLabel="bocongan.gov.vn"
        href="/tin-tuc?category=GOOD_DEEDS"
      />
      <RealBannerCard
        src="/images/banners/banner-bca-phu.webp"
        alt={`Thông tin tuyên truyền chính thống - ${settings.unitShortName}`}
        sourceLabel="bocongan.gov.vn"
        href={settings.facebookUrl}
        external
      />
    </section>
  );
}
