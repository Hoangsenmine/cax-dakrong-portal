export interface PublicServiceItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon:
    | "Home"
    | "CreditCard"
    | "Car"
    | "Flame"
    | "Globe"
    | "ShieldAlert"
    | "Building2"
    | "Stamp"
    | "FileWarning";
  gradient: string;
}

export const PUBLIC_SERVICES: PublicServiceItem[] = [
  {
    id: "cu-tru",
    title: "Quản lý cư trú",
    description: "Đăng ký thường trú, tạm trú, gia hạn tạm trú, khai báo tạm vắng và thông báo lưu trú trực tuyến.",
    url: "https://dichvucong.bocongan.gov.vn",
    icon: "Home",
    gradient: "from-[#7f1d1d] via-[#991b1b] to-[#450a0a]",
  },
  {
    id: "can-cuoc",
    title: "Căn cước / VNeID",
    description: "Đăng ký lịch hẹn cấp mới, cấp đổi, cấp lại thẻ Căn cước và kích hoạt định danh điện tử mức 2.",
    url: "https://dichvucong.bocongan.gov.vn",
    icon: "CreditCard",
    gradient: "from-[#1e3a8a] via-[#1d4ed8] to-[#0f172a]",
  },
  {
    id: "dang-ky-xe",
    title: "Đăng ký phương tiện",
    description: "Đăng ký xe mô tô, xe gắn máy, cấp biển số định danh và thủ tục thu hồi đăng ký xe.",
    url: "https://dichvucong.bocongan.gov.vn",
    icon: "Car",
    gradient: "from-[#065f46] via-[#047857] to-[#022c22]",
  },
  {
    id: "pccc",
    title: "Phòng cháy, chữa cháy",
    description: "Thẩm duyệt thiết kế, kiểm tra nghiệm thu và khai báo cơ sở bảo đảm an toàn PCCC.",
    url: "https://dichvucong.bocongan.gov.vn",
    icon: "Flame",
    gradient: "from-[#9a3412] via-[#c2410c] to-[#431407]",
  },
  {
    id: "xuat-nhap-canh",
    title: "Xuất nhập cảnh",
    description: "Đề nghị cấp hộ chiếu phổ thông trực tuyến mức độ 4, trình báo mất hộ chiếu và khai báo tạm trú người nước ngoài.",
    url: "https://dichvucong.bocongan.gov.vn",
    icon: "Globe",
    gradient: "from-[#312e81] via-[#4338ca] to-[#1e1b4b]",
  },
  {
    id: "vu-khi",
    title: "Vũ khí, vật liệu nổ",
    description: "Thủ tục quản lý, cấp phép sử dụng công cụ hỗ trợ và tiếp nhận thông tin giao nộp vật liệu nổ.",
    url: "https://dichvucong.bocongan.gov.vn",
    icon: "ShieldAlert",
    gradient: "from-[#374151] via-[#1f2937] to-[#030712]",
  },
  {
    id: "kd-dieu-kien",
    title: "Ngành nghề KD có điều kiện",
    description: "Cấp mới, cấp đổi Giấy chứng nhận đủ điều kiện về an ninh, trật tự đối với cơ sở kinh doanh.",
    url: "https://dichvucong.bocongan.gov.vn",
    icon: "Building2",
    gradient: "from-[#701a75] via-[#86198f] to-[#4a044e]",
  },
  {
    id: "con-dau",
    title: "Đăng ký quản lý con dấu",
    description: "Đăng ký mẫu con dấu mới, đổi lại, cấp lại Giấy chứng nhận đăng ký mẫu con dấu cho cơ quan, tổ chức.",
    url: "https://dichvucong.bocongan.gov.vn",
    icon: "Stamp",
    gradient: "from-[#78350f] via-[#92400e] to-[#451a03]",
  },
  {
    id: "nop-phat-gt",
    title: "Nộp phạt vi phạm giao thông",
    description: "Tra cứu quyết định xử phạt và nộp phạt trực tuyến qua Cổng Dịch vụ công Quốc gia nhanh chóng, minh bạch.",
    url: "https://dichvucong.gov.vn",
    icon: "FileWarning",
    gradient: "from-[#991b1b] via-[#b91c1c] to-[#1f2937]",
  },
];
