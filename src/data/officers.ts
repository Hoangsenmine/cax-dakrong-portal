export interface Officer {
  id: number;
  fullName: string;
  rank: string;
  position: string;
  division: string;
  phone: string;
  area: string;
  note: string;
}

/**
 * Danh sách các thôn/bản thực tế trên địa bàn xã Đakrông, tỉnh Quảng Trị
 * (có thể cập nhật thêm/bớt tại trang quản trị /admin).
 */
export const HAMLETS = [
  "Ban Chỉ huy",
  "Thôn Vùng Kho",
  "Thôn Klu",
  "Thôn Ba Ngào",
  "Thôn Cu Pua",
  "Thôn Khe Ngài",
  "Thôn Chân Rò",
  "Thôn Xa Lăng",
  "Thôn Pa Tầng",
  "Thôn Làng Cát",
  "Thôn Tà Lêng",
] as const;

/**
 * Danh sách cán bộ mẫu - hãy thay thế bằng thông tin cán bộ chính thức của đơn vị khi đưa vào vận hành.
 */
export const OFFICERS: Officer[] = [
  {
    id: 1,
    fullName: "Nguyễn Văn A",
    rank: "Thiếu tá",
    position: "Trưởng Công an xã",
    division: "Ban Chỉ huy",
    phone: "09xx.xxx.001",
    area: "Ban Chỉ huy",
    note: "Phụ trách chung toàn diện công tác Công an xã",
  },
  {
    id: 2,
    fullName: "Trần Quốc B",
    rank: "Đại úy",
    position: "Phó Trưởng Công an xã",
    division: "Ban Chỉ huy",
    phone: "09xx.xxx.002",
    area: "Ban Chỉ huy",
    note: "Phụ trách công tác phòng chống tội phạm và PCCC",
  },
  {
    id: 3,
    fullName: "Lê Minh C",
    rank: "Đại úy",
    position: "Phó Trưởng Công an xã",
    division: "Ban Chỉ huy",
    phone: "09xx.xxx.003",
    area: "Ban Chỉ huy",
    note: "Phụ trách QLHC về TTXH, cư trú và chuyển đổi số",
  },
  {
    id: 4,
    fullName: "Phạm Đức D",
    rank: "Thượng úy",
    position: "Cảnh sát khu vực",
    division: "Tổ Cảnh sát khu vực",
    phone: "09xx.xxx.004",
    area: "Thôn Vùng Kho",
    note: "Phụ trách địa bàn Thôn Vùng Kho, hướng dẫn VNeID và cư trú",
  },
  {
    id: 5,
    fullName: "Hoàng Văn E",
    rank: "Thượng úy",
    position: "Cảnh sát khu vực",
    division: "Tổ Cảnh sát khu vực",
    phone: "09xx.xxx.005",
    area: "Thôn Klu",
    note: "Phụ trách địa bàn Thôn Klu, quản lý tạm trú - tạm vắng",
  },
  {
    id: 6,
    fullName: "Hồ Văn F",
    rank: "Trung úy",
    position: "Cảnh sát khu vực",
    division: "Tổ Cảnh sát khu vực",
    phone: "09xx.xxx.006",
    area: "Thôn Ba Ngào",
    note: "Phụ trách địa bàn Thôn Ba Ngào, tuyên truyền ATGT và PCCC",
  },
  {
    id: 7,
    fullName: "Võ Thị G",
    rank: "Thượng úy",
    position: "Cán bộ Tổng hợp",
    division: "Tổ Tổng hợp",
    phone: "09xx.xxx.007",
    area: "Thôn Cu Pua",
    note: "Tiếp công dân, giải quyết thủ tục cư trú & phụ trách Thôn Cu Pua",
  },
  {
    id: 8,
    fullName: "Đặng Quang H",
    rank: "Đại úy",
    position: "Tổ trưởng PCTP",
    division: "Tổ Phòng chống tội phạm",
    phone: "09xx.xxx.008",
    area: "Thôn Khe Ngài",
    note: "Phụ trách phòng chống tội phạm, phụ trách địa bàn Thôn Khe Ngài",
  },
  {
    id: 9,
    fullName: "Kăn Văn I",
    rank: "Trung úy",
    position: "Cảnh sát khu vực",
    division: "Tổ Cảnh sát khu vực",
    phone: "09xx.xxx.009",
    area: "Thôn Pa Tầng",
    note: "Phụ trách địa bàn Thôn Pa Tầng, vận động giao nộp vũ khí",
  },
  {
    id: 10,
    fullName: "A Lăng K",
    rank: "Trung úy",
    position: "Cán bộ điều tra ban đầu",
    division: "Tổ Phòng chống tội phạm",
    phone: "09xx.xxx.010",
    area: "Thôn Chân Rò",
    note: "Phụ trách địa bàn Thôn Chân Rò, tuần tra kiểm soát ANTT",
  },
  {
    id: 11,
    fullName: "Ngô Thanh L",
    rank: "Thượng úy",
    position: "Cảnh sát khu vực",
    division: "Tổ Cảnh sát khu vực",
    phone: "09xx.xxx.011",
    area: "Thôn Xa Lăng",
    note: "Phụ trách địa bàn Thôn Xa Lăng, đăng ký mô tô - xe gắn máy",
  },
  {
    id: 12,
    fullName: "Bùi Thị M",
    rank: "Thiếu úy",
    position: "Cán bộ trực ban",
    division: "Tổ Tổng hợp",
    phone: "09xx.xxx.012",
    area: "Thôn Làng Cát",
    note: "Tiếp nhận Hộp thư ANTT trực tuyến và xử lý hồ sơ DVC",
  },
];
