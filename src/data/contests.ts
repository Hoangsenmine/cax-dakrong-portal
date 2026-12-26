export interface ContestItem {
  id: string;
  title: string;
  image: string;
  imageSource?: string;
  period: string;
  status: "Đang diễn ra" | "Sắp kết thúc";
  organizer: string;
  description: string;
  rules: string[];
  joinUrl: string;
}

export const CONTESTS: ContestItem[] = [
  {
    id: "cuoc-thi-tim-hieu-hien-phap-phap-luat-2026",
    title: "Cuộc thi trực tuyến trên Cổng Pháp luật Quốc gia: Tìm hiểu Hiến pháp và pháp luật",
    image: "/images/banners/cuoc-thi-phap-luat.jpg",
    imageSource: "Cổng TTĐT Bộ Công an (bocongan.gov.vn)",
    period: "01/12/2026 – 15/01/2027",
    status: "Đang diễn ra",
    organizer: "Bộ Tư pháp & Bộ Công an phối hợp triển khai",
    description:
      "Cuộc thi nhằm nâng cao nhận thức pháp luật cho cán bộ, học sinh và nhân dân trên địa bàn theo quy định mới của Hiến pháp và các đạo luật liên quan.",
    rules: [
      "Đối tượng dự thi: Toàn thể công dân đang cư trú, học tập, làm việc trên địa bàn.",
      "Hình thức: Trắc nghiệm trực tuyến gồm 20 câu hỏi và 01 câu dự đoán số người trả lời đúng.",
      "Mỗi thí sinh được phép tham gia tối đa 03 lượt thi; lấy kết quả cao nhất.",
    ],
    joinUrl: "https://bocongan.gov.vn",
  },
  {
    id: "tuyen-truyen-lai-xe-an-toan-2026",
    title: "Tìm hiểu quy định trật tự an toàn giao thông & kỹ năng lái xe an toàn năm 2026",
    image: "/images/real/qt-lai-xe-an-toan.jpg",
    imageSource: "Cổng TTĐT Công an tỉnh Quảng Trị (congan.quangtri.gov.vn)",
    period: "10/12/2026 – 31/01/2027",
    status: "Đang diễn ra",
    organizer: "Phòng Cảnh sát giao thông - Công an tỉnh Quảng Trị",
    description:
      "Trang bị kiến thức thực tế về Luật Trật tự, an toàn giao thông đường bộ và kỹ năng điều khiển phương tiện an toàn cho người dân, người giao hàng và học sinh.",
    rules: [
      "Thí sinh trả lời bộ câu hỏi tình huống thực tế về an toàn giao thông đường bộ.",
      "Cơ cấu giải thưởng gồm giải Nhất, Nhì, Ba và các giải Khuyến khích cho cá nhân xuất sắc.",
    ],
    joinUrl: "https://congan.quangtri.gov.vn",
  },
  {
    id: "huan-luyen-tim-hieu-pccc-2026",
    title: "Phong trào toàn dân tìm hiểu kiến thức Phòng cháy, chữa cháy và CNCH năm 2026",
    image: "/images/real/qt-pccc-bo-trach.jpg",
    imageSource: "Cổng TTĐT Công an tỉnh Quảng Trị (congan.quangtri.gov.vn)",
    period: "05/12/2026 – 10/01/2027",
    status: "Sắp kết thúc",
    organizer: "Phòng Cảnh sát PCCC & CNCH - Công an tỉnh Quảng Trị",
    description:
      "Phổ biến kỹ năng xử lý sự cố cháy nổ ban đầu trong gia đình, hộ kinh doanh và cách sử dụng an toàn các thiết bị điện.",
    rules: [
      "Thời gian làm bài tối đa 15 phút/lượt thi.",
      "Chứng nhận tham gia điện tử được cấp ngay khi thí sinh đạt từ 80% số câu trả lời đúng trở lên.",
    ],
    joinUrl: "https://congan.quangtri.gov.vn",
  },
];
