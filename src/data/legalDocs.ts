export type LegalDocType = "ALL" | "LUAT" | "BO_LUAT" | "NGHI_DINH" | "THONG_TU";

export interface LegalDocument {
  id: string;
  number: string;
  type: Exclude<LegalDocType, "ALL">;
  typeLabel: string;
  title: string;
  summary: string;
  issuer: string;
  issuedDate: string;
  effectiveDate: string;
  status: "Đang có hiệu lực" | "Hết hiệu lực một phần";
  contentPreview: string[];
}

export const LEGAL_DOC_TYPES: { key: LegalDocType; label: string }[] = [
  { key: "ALL", label: "Tất cả các văn bản" },
  { key: "LUAT", label: "Luật" },
  { key: "BO_LUAT", label: "Bộ luật" },
  { key: "NGHI_DINH", label: "Nghị định" },
  { key: "THONG_TU", label: "Thông tư" },
];

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: "1",
    number: "117/2025/QH15",
    type: "LUAT",
    typeLabel: "Luật",
    title: "Luật Bảo vệ bí mật nhà nước (sửa đổi)",
    summary:
      "Quy định về bí mật nhà nước, hoạt động bảo vệ bí mật nhà nước và trách nhiệm của cơ quan, tổ chức, cá nhân có liên quan.",
    issuer: "Quốc hội",
    issuedDate: "28/11/2025",
    effectiveDate: "01/07/2026",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Chương I quy định phạm vi điều chỉnh, nguyên tắc bảo vệ bí mật nhà nước và các hành vi bị nghiêm cấm.",
      "Tăng cường trách nhiệm bảo mật khi trao đổi, lưu trữ tài liệu trên môi trường điện tử và không gian mạng.",
    ],
  },
  {
    id: "2",
    number: "116/2025/QH15",
    type: "LUAT",
    typeLabel: "Luật",
    title: "Luật An ninh mạng (sửa đổi, bổ sung)",
    summary:
      "Cập nhật các biện pháp bảo vệ an ninh quốc gia, trật tự an toàn xã hội và quyền lợi hợp pháp của tổ chức, cá nhân trên không gian mạng.",
    issuer: "Quốc hội",
    issuedDate: "27/11/2025",
    effectiveDate: "01/07/2026",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Bổ sung các quy định phòng ngừa lừa đảo trực tuyến, mạo danh cơ quan nhà nước và sử dụng công nghệ giả mạo (Deepfake).",
      "Quy định trách nhiệm của doanh nghiệp cung cấp dịch vụ mạng xã hội trong việc gỡ bỏ thông tin vi phạm pháp luật.",
    ],
  },
  {
    id: "3",
    number: "36/2024/QH15",
    type: "LUAT",
    typeLabel: "Luật",
    title: "Luật Trật tự, an toàn giao thông đường bộ",
    summary:
      "Quy định về quy tắc, phương tiện, người tham gia giao thông đường bộ, chỉ huy điều khiển và giải quyết tai nạn giao thông.",
    issuer: "Quốc hội",
    issuedDate: "27/06/2024",
    effectiveDate: "01/01/2025",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Quy định hệ thống điểm của giấy phép lái xe (12 điểm) và điều kiện phục hồi điểm.",
      "Nghiêm cấm điều khiển phương tiện tham gia giao thông mà trong máu hoặc hơi thở có nồng độ cồn.",
    ],
  },
  {
    id: "4",
    number: "26/2023/QH15",
    type: "LUAT",
    typeLabel: "Luật",
    title: "Luật Căn cước",
    summary:
      "Quy định về Cơ sở dữ liệu quốc gia về dân cư, Cơ sở dữ liệu căn cước, thẻ Căn cước và căn cước điện tử.",
    issuer: "Quốc hội",
    issuedDate: "27/11/2023",
    effectiveDate: "01/07/2024",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Đổi tên thẻ Căn cước công dân thành thẻ Căn cước và mở rộng đối tượng cấp thẻ cho công dân dưới 14 tuổi.",
      "Tạo hành lang pháp lý cho việc tích hợp nhiều giấy tờ hành chính vào căn cước điện tử VNeID.",
    ],
  },
  {
    id: "5",
    number: "168/2024/NĐ-CP",
    type: "NGHI_DINH",
    typeLabel: "Nghị định",
    title: "Nghị định quy định xử phạt vi phạm hành chính về trật tự, an toàn giao thông đường bộ",
    summary:
      "Quy định chi tiết mức xử phạt, trừ điểm và phục hồi điểm giấy phép lái xe đối với các hành vi vi phạm giao thông.",
    issuer: "Chính phủ",
    issuedDate: "26/12/2024",
    effectiveDate: "01/01/2025",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Điều chỉnh tăng mức xử phạt đối với các hành vi nguy hiểm trực tiếp gây tai nạn như vượt đèn đỏ, đi ngược chiều, lạng lách.",
      "Hướng dẫn rõ cơ chế trừ điểm giấy phép lái xe trực tiếp trên hệ thống dữ liệu điện tử.",
    ],
  },
  {
    id: "6",
    number: "30/2023/QH15",
    type: "LUAT",
    typeLabel: "Luật",
    title: "Luật Lực lượng tham gia bảo vệ an ninh, trật tự ở cơ sở",
    summary:
      "Quy định vị trí, chức năng, nhiệm vụ và chế độ chính sách đối với lực lượng bảo vệ ANTT tại thôn, bản, tổ dân phố.",
    issuer: "Quốc hội",
    issuedDate: "28/11/2023",
    effectiveDate: "01/07/2024",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Kiện toàn thống nhất ba lực lượng bảo vệ dân phố, Công an xã bán chuyên trách và đội trưởng/đội phó dân phòng thành Tổ bảo vệ ANTT ở cơ sở.",
    ],
  },
  {
    id: "7",
    number: "68/2020/QH14",
    type: "LUAT",
    typeLabel: "Luật",
    title: "Luật Cư trú",
    summary:
      "Quy định quyền tự do cư trú, trình tự đăng ký thường trú, tạm trú, khai báo tạm vắng và quản lý cư trú.",
    issuer: "Quốc hội",
    issuedDate: "13/11/2020",
    effectiveDate: "01/07/2021",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Bãi bỏ sổ hộ khẩu giấy, thay thế hoàn toàn bằng quản lý cư trú qua Cơ sở dữ liệu quốc gia về dân cư.",
    ],
  },
  {
    id: "8",
    number: "100/2015/QH13",
    type: "BO_LUAT",
    typeLabel: "Bộ luật",
    title: "Bộ luật Hình sự (sửa đổi, bổ sung năm 2017)",
    summary:
      "Quy định về tội phạm và hình phạt đối với các hành vi nguy hiểm cho xã hội, bảo vệ quyền con người và trật tự pháp luật.",
    issuer: "Quốc hội",
    issuedDate: "27/11/2015",
    effectiveDate: "01/01/2018",
    status: "Hết hiệu lực một phần",
    contentPreview: [
      "Hệ thống hóa đầy đủ các nhóm tội phạm về an ninh quốc gia, trật tự xã hội, kinh tế, ma túy và công nghệ thông tin.",
    ],
  },
  {
    id: "9",
    number: "79/2024/TT-BCA",
    type: "THONG_TU",
    typeLabel: "Thông tư",
    title: "Thông tư quy định về cấp, thu hồi chứng nhận đăng ký xe, biển số xe cơ giới",
    summary:
      "Hướng dẫn chi tiết quy trình đăng ký xe trực tuyến, cấp biển số định danh và thủ tục thu hồi khi chuyển nhượng xe.",
    issuer: "Bộ Công an",
    issuedDate: "15/11/2024",
    effectiveDate: "01/01/2025",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Quy định cụ thể phân cấp đăng ký xe mô tô, xe gắn máy tại Công an cấp xã và trách nhiệm của chủ xe khi bán xe.",
    ],
  },
  {
    id: "10",
    number: "25/2018/QH14",
    type: "LUAT",
    typeLabel: "Luật",
    title: "Luật Tố cáo (Điều 25 về bảo vệ bí mật thông tin người tố cáo)",
    summary:
      "Bảo vệ tuyệt đối danh tính, địa chỉ và thông tin cá nhân của công dân khi thực hiện quyền tố cáo, kiến nghị phản ánh.",
    issuer: "Quốc hội",
    issuedDate: "12/06/2018",
    effectiveDate: "01/01/2019",
    status: "Đang có hiệu lực",
    contentPreview: [
      "Cơ quan, tổ chức, cá nhân có thẩm quyền giải quyết tố cáo có trách nhiệm giữ bí mật họ tên, địa chỉ, bút tích và thông tin cá nhân khác của người tố cáo.",
    ],
  },
];

export function getLegalDocCountByType(type: LegalDocType): number {
  if (type === "ALL") return LEGAL_DOCUMENTS.length;
  return LEGAL_DOCUMENTS.filter((d) => d.type === type).length;
}
