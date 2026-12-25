export interface ContestItem {
  id: string;
  title: string;
  image: string;
  period: string;
  status: "Đang diễn ra" | "Sắp kết thúc";
  organizer: string;
  description: string;
  rules: string[];
  joinUrl: string;
}

export const CONTESTS: ContestItem[] = [
  {
    id: "cuoc-thi-atgt-2026",
    title: "Cuộc thi trực tuyến tìm hiểu pháp luật về trật tự, an toàn giao thông năm 2026",
    image: "/images/contest-1.svg",
    period: "01/12/2026 – 15/01/2027",
    status: "Đang diễn ra",
    organizer: "Ban An toàn giao thông & Công an tỉnh Quảng Trị",
    description:
      "Cuộc thi nhằm nâng cao nhận thức, văn hóa tham gia giao thông an toàn cho cán bộ, học sinh và nhân dân trên địa bàn theo quy định mới của Luật Trật tự, ATGT đường bộ.",
    rules: [
      "Đối tượng dự thi: Toàn thể công dân đang cư trú, học tập, làm việc trên địa bàn.",
      "Hình thức: Trắc nghiệm trực tuyến gồm 20 câu hỏi và 01 câu dự đoán số người trả lời đúng.",
      "Mỗi thí sinh được phép tham gia tối đa 03 lượt thi; lấy kết quả cao nhất.",
    ],
    joinUrl: "https://dichvucong.gov.vn",
  },
  {
    id: "cuoc-thi-an-toan-mang-2026",
    title: "Cuộc thi tìm hiểu kỹ năng phòng chống lừa đảo trên không gian mạng",
    image: "/images/contest-2.svg",
    period: "10/12/2026 – 31/01/2027",
    status: "Đang diễn ra",
    organizer: "Công an tỉnh Quảng Trị phối hợp Sở TT&TT",
    description:
      "Trang bị kỹ năng nhận diện tin giả, bẫy việc làm online, giả danh cơ quan nhà nước và bảo vệ tài khoản định danh điện tử VNeID an toàn.",
    rules: [
      "Thí sinh trả lời bộ câu hỏi tình huống thực tế về an toàn thông tin.",
      "Cơ cấu giải thưởng gồm giải Nhất, Nhì, Ba và các giải Khuyến khích cho cá nhân xuất sắc.",
    ],
    joinUrl: "https://dichvucong.bocongan.gov.vn",
  },
  {
    id: "cuoc-thi-pccc-2026",
    title: "Cuộc thi trực tuyến toàn dân tìm hiểu kiến thức Phòng cháy, chữa cháy và CNCH",
    image: "/images/contest-3.svg",
    period: "05/12/2026 – 10/01/2027",
    status: "Sắp kết thúc",
    organizer: "Cục Cảnh sát PCCC & CNCH - Bộ Công an",
    description:
      "Phổ biến kỹ năng xử lý sự cố cháy nổ ban đầu trong gia đình, hộ kinh doanh và cách sử dụng an toàn các thiết bị điện.",
    rules: [
      "Thời gian làm bài tối đa 15 phút/lượt thi.",
      "Chứng nhận tham gia điện tử được cấp ngay khi thí sinh đạt từ 80% số câu trả lời đúng trở lên.",
    ],
    joinUrl: "https://dichvucong.bocongan.gov.vn",
  },
];
