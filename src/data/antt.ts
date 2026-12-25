export interface AnttCategory {
  key: string;
  label: string;
  shortDesc: string;
  featuredOnHome?: boolean;
  group: string;
}

export interface AnttReport {
  code: string;
  createdAt: string;
  updatedAt: string;
  anonymous: boolean;
  fullName?: string;
  phone?: string;
  address?: string;
  categoryKey: string;
  categoryLabel: string;
  rawContent: string;
  normalizedContent: string;
  urgent: boolean;
  attachments: string[];
  locationLabel?: string;
  status: "Đã tiếp nhận" | "Đang xác minh" | "Đã xử lý";
  timeline: {
    time: string;
    title: string;
    detail: string;
    done: boolean;
  }[];
  officerResponse?: string;
}

export const ANTT_CATEGORIES: AnttCategory[] = [
  {
    key: "MA_TUY",
    label: "Tội phạm Ma túy",
    shortDesc: "Tàng trữ, mua bán, tổ chức sử dụng trái phép chất ma túy trên địa bàn.",
    featuredOnHome: true,
    group: "Tố giác tội phạm",
  },
  {
    key: "CO_BAC",
    label: "Cờ bạc, Số đề, Đá gà",
    shortDesc: "Tụ điểm đánh bạc ăn tiền, ghi số đề, cá độ bóng đá, đá gà trái phép.",
    featuredOnHome: true,
    group: "Tố giác tội phạm",
  },
  {
    key: "LUA_DAO_MANG",
    label: "Lừa đảo qua mạng",
    shortDesc: "Giả danh Công an, lừa đảo việc làm online, chiếm đoạt tài khoản ngân hàng.",
    featuredOnHome: true,
    group: "Tố giác tội phạm",
  },
  {
    key: "TROM_CAP",
    label: "Trộm cắp tài sản",
    shortDesc: "Phản ánh mất trộm xe máy, nông sản, đối tượng nghi vấn rình rập ban đêm.",
    featuredOnHome: true,
    group: "Tố giác tội phạm",
  },
  {
    key: "TIN_DUNG_DEN",
    label: "Tín dụng đen, Đòi nợ",
    shortDesc: "Rải tờ rơi cho vay nặng lãi, đòi nợ thuê, đe dọa uy hiếp tinh thần người dân.",
    featuredOnHome: true,
    group: "Tố giác tội phạm",
  },
  {
    key: "ANTT",
    label: "Gây rối & Bạo lực",
    shortDesc: "Đánh nhau, gây rối trật tự công cộng, bạo lực gia đình, tụ tập ban đêm.",
    featuredOnHome: true,
    group: "Phản ánh ANTT",
  },
  {
    key: "ATGT",
    label: "Trật tự ATGT, Nẹt pô",
    shortDesc: "Lạng lách đánh võng, xe độ chế nẹt pô, lấn chiếm hành lang giao thông.",
    group: "Phản ánh ANTT",
  },
  {
    key: "MOI_TRUONG",
    label: "Môi trường",
    shortDesc: "Xả rác thải trái phép, gây tiếng ồn kéo dài, ô nhiễm nguồn nước khu dân cư.",
    group: "Phản ánh dân sinh",
  },
  {
    key: "THAI_DO_PHUC_VU",
    label: "Thái độ phục vụ",
    shortDesc: "Góp ý về tinh thần trách nhiệm, thái độ tiếp công dân của cán bộ, chiến sĩ.",
    group: "Góp ý xây dựng",
  },
  {
    key: "TTHC",
    label: "Thắc mắc Thủ tục hành chính",
    shortDesc: "Hỏi đáp về cư trú, căn cước, đăng ký xe, VNeID và dịch vụ công trực tuyến.",
    group: "Hỏi đáp TTHC",
  },
  {
    key: "KHAC",
    label: "Ý kiến / Phản ánh khác",
    shortDesc: "Mọi thông tin, kiến nghị khác liên quan đến tình hình địa bàn xã Darkong.",
    group: "Kiến nghị chung",
  },
];

export const HOME_DEMO_EXAMPLES = [
  {
    raw: "tối qua khoảng 10h ở ngã ba thôn 2 có nhóm thanh niên nẹt pô phóng nhanh lắm đề nghị công an kiểm tra giúp",
    normalized:
      "Phản ánh về việc vào khoảng 22h00 ngày hôm trước tại khu vực ngã ba Thôn 2 xuất hiện nhóm thanh niên điều khiển xe mô tô có hành vi nẹt pô, chạy tốc độ cao gây mất trật tự an toàn giao thông. Đề nghị Công an xã kiểm tra, xử lý.",
    group: "Phản ánh ANTT",
    field: "Trật tự an toàn giao thông",
    area: "Thôn 2",
  },
  {
    raw: "có số điện thoại lạ tự xưng công an bảo e bấm link cập nhật vneid để ko bị khóa sim mong xã xác minh",
    normalized:
      "Tố giác dấu hiệu lừa đảo qua không gian mạng: đối tượng sử dụng số điện thoại lạ giả danh cán bộ Công an, yêu cầu công dân truy cập đường dẫn lạ để cập nhật VNeID. Đề nghị đơn vị xác minh và cảnh báo người dân.",
    group: "Tố giác tội phạm",
    field: "Lừa đảo qua mạng",
    area: "Không gian mạng",
  },
  {
    raw: "nhà gần cuối bản a bung đêm nào cũng có mấy người lạ tụ tập khả nghi nghi đánh bạc đề nghị kiểm tra",
    normalized:
      "Tin báo nghi vấn tụ điểm đánh bạc trái phép tại khu vực cuối Bản A Bung vào khung giờ ban đêm. Đề nghị Công an xã Darkong bố trí xác minh, tuần tra bảo đảm an ninh trật tự.",
    group: "Tố giác tội phạm",
    field: "Cờ bạc, Số đề, Đá gà",
    area: "Bản A Bung",
  },
];

export const SEEDED_REPORTS: AnttReport[] = [
  {
    code: "DK2026",
    createdAt: "22/12/2026 09:15",
    updatedAt: "23/12/2026 14:30",
    anonymous: false,
    fullName: "Công dân xã Darkong (đã ẩn danh một phần)",
    phone: "09xx.xxx.482",
    address: "Thôn 2, xã Darkong",
    categoryKey: "ATGT",
    categoryLabel: "Trật tự ATGT, Nẹt pô",
    rawContent:
      "Buổi tối tại đoạn đường liên xã gần Thôn 2 thường có thanh niên chạy xe tốc độ cao, nẹt pô gây ồn.",
    normalizedContent:
      "Phản ánh tình trạng thanh thiếu niên điều khiển xe mô tô độ chế, nẹt pô và chạy tốc độ cao vào buổi tối trên tuyến đường liên xã đoạn qua Thôn 2. Đề nghị Công an xã tuần tra, xử lý.",
    urgent: false,
    attachments: ["anh-hien-truong-mau.jpg"],
    locationLabel: "Đường liên xã đoạn qua Thôn 2",
    status: "Đã xử lý",
    officerResponse:
      "Công an xã Darkong đã tổ chức tuần tra mật phục trong 03 đêm liên tiếp (22–24/12), nhắc nhở 02 trường hợp và lập biên bản xử lý 01 phương tiện thay đổi kết cấu ống xả. Cảm ơn công dân đã kịp thời phản ánh!",
    timeline: [
      {
        time: "22/12/2026 09:15",
        title: "Đã tiếp nhận phản ánh điện tử",
        detail: "Hệ thống cấp mã biên nhận DK2026 và chuyển tới Tổ trực ban Công an xã.",
        done: true,
      },
      {
        time: "22/12/2026 11:20",
        title: "Phân công cán bộ xác minh",
        detail: "Giao Tổ Cảnh sát khu vực phối hợp tuần tra kiểm soát tại địa bàn Thôn 2.",
        done: true,
      },
      {
        time: "23/12/2026 14:30",
        title: "Đã hoàn tất xử lý & trả lời công dân",
        detail: "Đã xử lý vi phạm và duy trì lịch tuần tra thường xuyên tại khu vực.",
        done: true,
      },
    ],
  },
  {
    code: "QS2026",
    createdAt: "24/12/2026 16:05",
    updatedAt: "24/12/2026 17:10",
    anonymous: true,
    categoryKey: "LUA_DAO_MANG",
    categoryLabel: "Lừa đảo qua mạng",
    rawContent:
      "Có tài khoản nhắn tin giả danh nhân viên điện lực báo cắt điện nếu không bấm link thanh toán.",
    normalizedContent:
      "Tin báo dấu hiệu lừa đảo chiếm đoạt tài sản qua mạng: tài khoản lạ giả danh nhân viên điện lực gửi đường dẫn yêu cầu chuyển tiền thanh toán để không bị cắt điện.",
    urgent: true,
    attachments: [],
    locationLabel: "Gửi ẩn danh",
    status: "Đang xác minh",
    officerResponse:
      "Đơn vị đã tiếp nhận thông tin, đang tổng hợp số điện thoại/đường link giả mạo để phối hợp cảnh báo rộng rãi trên nhóm Zalo ANTT và Cổng thông tin xã.",
    timeline: [
      {
        time: "24/12/2026 16:05",
        title: "Đã tiếp nhận tin báo ẩn danh",
        detail: "Thông tin người gửi được bảo mật tuyệt đối theo Điều 25 Luật Tố cáo.",
        done: true,
      },
      {
        time: "24/12/2026 17:10",
        title: "Đang xác minh thông tin",
        detail: "Tổ PCTP đang rà soát dấu hiệu lừa đảo và soạn cảnh báo phòng ngừa.",
        done: true,
      },
      {
        time: "Dự kiến 26/12/2026",
        title: "Hoàn tất kết quả xử lý",
        detail: "Cập nhật kết quả phản hồi trên hệ thống tra cứu mã QS2026.",
        done: false,
      },
    ],
  },
];

const STORAGE_KEY = "cax_darkong_antt_reports_v1";

export function normalizeCitizenText(raw: string, categoryLabel: string): string {
  const cleaned = raw.trim().replace(/\s+/g, " ");
  if (!cleaned) return "";
  const capitalized = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  const endsWithPunct = /[.!?]$/.test(capitalized);
  return `Nội dung phản ánh thuộc lĩnh vực "${categoryLabel}": ${capitalized}${
    endsWithPunct ? "" : "."
  } Đề nghị Công an xã Darkong tiếp nhận, xác minh và xử lý theo quy định pháp luật.`;
}

export function generateTrackingCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "DK";
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function getStoredReports(): AnttReport[] {
  if (typeof window === "undefined") return SEEDED_REPORTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEEDED_REPORTS;
    const parsed = JSON.parse(raw) as AnttReport[];
    return [...parsed, ...SEEDED_REPORTS];
  } catch {
    return SEEDED_REPORTS;
  }
}

export function saveReport(report: AnttReport): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as AnttReport[]) : [];
    const next = [report, ...existing.filter((r) => r.code !== report.code)];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function getReportByCode(code: string): AnttReport | undefined {
  const target = code.trim().toUpperCase();
  if (!target) return undefined;
  return getStoredReports().find((r) => r.code.toUpperCase() === target);
}
