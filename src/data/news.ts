export type NewsCategoryKey =
  | "ACTIVITIES"
  | "SECURITY"
  | "GOOD_DEEDS"
  | "LEGAL"
  | "GENERAL"
  | "LOCAL"
  | "PROVINCIAL"
  | "DOMESTIC";

export interface NewsCategory {
  key: NewsCategoryKey;
  label: string;
  shortLabel: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: NewsCategoryKey;
  date: string;
  views: number;
  author: string;
  image: string;
  featured?: boolean;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  { key: "ACTIVITIES", label: "TIN HOẠT ĐỘNG", shortLabel: "Tin hoạt động" },
  { key: "SECURITY", label: "AN NINH - TRẬT TỰ", shortLabel: "An ninh - trật tự" },
  { key: "GOOD_DEEDS", label: "NGƯỜI TỐT VIỆC TỐT", shortLabel: "Người tốt việc tốt" },
  { key: "LEGAL", label: "TUYÊN TRUYỀN PHÁP LUẬT", shortLabel: "Tuyên truyền pháp luật" },
  { key: "GENERAL", label: "TIN TỔNG HỢP", shortLabel: "Tin tổng hợp" },
  { key: "LOCAL", label: "TIN TRONG XÃ", shortLabel: "Tin trong xã" },
  { key: "PROVINCIAL", label: "TIN TRONG TỈNH", shortLabel: "Tin trong tỉnh" },
  { key: "DOMESTIC", label: "TIN TRONG NƯỚC", shortLabel: "Tin trong nước" },
];

export const NEWS_CATEGORY_MAP: Record<NewsCategoryKey, NewsCategory> =
  NEWS_CATEGORIES.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as Record<NewsCategoryKey, NewsCategory>);

/**
 * 10 bài viết sử dụng 10 ảnh thật khác nhau từ Fanpage chính thức
 * Công an xã Đakrông (https://www.facebook.com/caxdakrong.quangtri) — không trùng lặp ảnh.
 * Admin có thể đăng thêm bài mới trực tiếp tại /admin.
 */
export const NEWS_ARTICLES: NewsArticle[] = [
  // ACTIVITIES (3)
  {
    slug: "cong-an-xa-dakrong-kich-hoat-1825-tai-khoan-an-sinh-vneid",
    title:
      "Công an xã Đakrông kích hoạt 1.825 tài khoản an sinh xã hội trên ứng dụng VNeID",
    excerpt:
      "Từ ngày 13/12 đến 23/12/2026, Công an xã Đakrông đã huy động 220 lượt cán bộ, chiến sĩ xuống trực tiếp 11 thôn hỗ trợ người cao tuổi và đối tượng chính sách kích hoạt 1.825 tài khoản an sinh xã hội trên VNeID.",
    content: [
      "Thực hiện Đề án 06 của Chính phủ về phát triển ứng dụng dữ liệu dân cư, định danh và xác thực điện tử, từ ngày 13/12 đến 23/12/2026, Công an xã Đakrông (tỉnh Quảng Trị) đã đồng loạt ra quân tại 11/11 thôn trên địa bàn.",
      "Với phương châm 'Đi từng ngõ, gõ từng nhà, rà từng người', 220 lượt cán bộ, chiến sĩ đã trực tiếp đến tận hộ gia đình hướng dẫn người lớn tuổi, đối tượng bảo trợ xã hội và bà con vùng khó khăn kích hoạt thành công 1.825 tài khoản an sinh xã hội trên ứng dụng VNeID.",
      "Hoạt động giúp bà con tiếp cận thuận tiện, minh bạch các chính sách chi trả an sinh xã hội không dùng tiền mặt, góp phần thúc đẩy chuyển đổi số thiết thực tại cơ sở.",
    ],
    category: "ACTIVITIES",
    date: "24/12/2026",
    views: 542,
    author: "Công an xã Đakrông",
    image: "/images/real/vneid-1.jpg",
    featured: true,
  },
  {
    slug: "hoi-nghi-tong-ket-cong-tac-cong-an-nam-2026",
    title:
      "Công an xã Đakrông tổ chức Hội nghị tổng kết công tác Công an năm 2026, triển khai nhiệm vụ năm 2027",
    excerpt:
      "Hội nghị có sự tham dự, chỉ đạo của Đại tá Nguyễn Viết Ánh (Phó Giám đốc Công an tỉnh Quảng Trị), Bí thư Đảng ủy, Chủ tịch HĐND xã Hồ Văn Dương và Chủ tịch UBND xã Lê Hoài Phong.",
    content: [
      "Ngày 17/12/2026, Công an xã Đakrông long trọng tổ chức Hội nghị tổng kết công tác Công an năm 2026 và triển khai chương trình công tác năm 2027.",
      "Tại hội nghị, đơn vị đã đánh giá toàn diện kết quả giữ vững an ninh trật tự địa bàn, cải cách thủ tục hành chính, triển khai Đề án 06 và lắng nghe các tham luận tâm huyết từ các tổ công tác.",
      "Phát biểu chỉ đạo, lãnh đạo Công an tỉnh và cấp ủy, chính quyền xã ghi nhận nỗ lực bám sát cơ sở của tập thể Công an xã Đakrông và giao nhiệm vụ trọng tâm nâng cao hiệu quả phòng chống tội phạm trong năm 2027.",
    ],
    category: "ACTIVITIES",
    date: "17/12/2026",
    views: 386,
    author: "Công an xã Đakrông",
    image: "/images/real/hoi-nghi-1.jpg",
  },
  {
    slug: "ubnd-xa-dakrong-tong-ket-quoc-phong-an-ninh-2026",
    title:
      "UBND xã Đakrông tổ chức Hội nghị tổng kết công tác Quốc phòng – An ninh năm 2026, khen thưởng nhiều tập thể và cá nhân",
    excerpt:
      "Hội nghị đánh giá cao kết quả phối hợp giữa Công an xã và lực lượng quân sự, biên phòng trong giữ gìn an ninh chính trị, trật tự an toàn xã hội; trao giấy khen cho 5 tập thể và 10 cá nhân xuất sắc.",
    content: [
      "Ngày 10/12/2026, UBND xã Đakrông tổ chức Hội nghị tổng kết công tác Quốc phòng – An ninh năm 2026 và triển khai nhiệm vụ năm 2027 dưới sự chủ trì của Thường trực Đảng ủy và Chủ tịch UBND xã.",
      "Đại diện Ban Chỉ huy Công an xã đã trình bày báo cáo kết quả nổi bật trong năm qua, nhấn mạnh công tác tuần tra khép kín địa bàn, phòng ngừa tội phạm và bảo vệ an toàn các sự kiện chính trị trọng đại.",
      "Tại hội nghị, lãnh đạo xã đã trao Giấy khen biểu dương 5 tập thể và 10 cá nhân có thành tích xuất sắc trong phong trào bảo vệ an ninh Tổ quốc.",
    ],
    category: "ACTIVITIES",
    date: "10/12/2026",
    views: 318,
    author: "Ban Biên tập",
    image: "/images/real/khen-thuong.jpg",
  },

  // SECURITY (1)
  {
    slug: "bao-dam-an-ninh-an-toan-doan-cong-tac-pho-thu-tuong",
    title:
      "Công an xã Đakrông phối hợp bảo đảm an ninh, an toàn tuyệt đối đoàn công tác của Phó Thủ tướng Chính phủ",
    excerpt:
      "100% quân số Công an xã phối hợp cùng lực lượng Quân sự xã và Đồn Biên phòng Ba Nang triển khai phương án bảo vệ an toàn tại Trường Phổ thông nội trú TH&THCS Đakrông.",
    content: [
      "Ngày 21/10/2026, Công an xã Đakrông đã huy động tối đa lực lượng phối hợp chặt chẽ với Ban Chỉ huy Quân sự xã và Đồn Biên phòng Ba Nang bảo đảm an ninh, trật tự, an toàn giao thông phục vụ đoàn công tác của Phó Thủ tướng Chính phủ Lê Tiến Châu.",
      "Các chốt tuần tra, phân luồng được triển khai nghiêm túc từ sớm, bảo đảm buổi làm việc diễn ra an toàn, trang trọng và thuận lợi.",
    ],
    category: "SECURITY",
    date: "21/10/2026",
    views: 294,
    author: "Tổ Tổng hợp",
    image: "/images/real/bao-ve-antt.jpg",
  },

  // GOOD_DEEDS (1)
  {
    slug: "can-bo-cong-an-xa-xuong-tan-nha-ho-tro-nguoi-cao-tuoi-vneid",
    title:
      "Cán bộ Công an xã Đakrông xuống tận hộ gia đình hỗ trợ người cao tuổi kích hoạt VNeID",
    excerpt:
      "Tinh thần 'Vì nhân dân phục vụ' được cán bộ, chiến sĩ cụ thể hóa bằng những chuyến đi đến từng thôn, bản hỗ trợ người già yếu, đi lại khó khăn hoàn thiện tài khoản số.",
    content: [
      "Nhằm đảm bảo mọi công dân trên địa bàn xã Đakrông đều được hưởng đầy đủ tiện ích số và chế độ an sinh xã hội, các tổ công tác Cảnh sát khu vực đã trực tiếp đến từng hộ gia đình vùng sâu, vùng xa.",
      "Không ngại thời tiết hay khoảng cách địa lý, từng cán bộ kiên nhẫn hướng dẫn người dân thao tác trên điện thoại thông minh, bảo mật mã OTP và nhận diện các thủ đoạn lừa đảo trực tuyến.",
    ],
    category: "GOOD_DEEDS",
    date: "20/12/2026",
    views: 311,
    author: "Tổ CSKV",
    image: "/images/real/vneid-2.jpg",
  },

  // LEGAL (1)
  {
    slug: "tuyen-truyen-phap-luat-atgt-hoc-duong-xa-dakrong",
    title:
      "Tuyên truyền pháp luật về trật tự ATGT và hướng dẫn kỹ năng lái xe an toàn cho học sinh xã Đakrông",
    excerpt:
      "Phối hợp cùng các đơn vị đồng hành tổ chức tuyên truyền tại Trường PTDTBT TH&THCS Đakrông, hướng dẫn đội mũ bảo hiểm đúng cách và ký cam kết chấp hành pháp luật cho 1.625 học sinh.",
    content: [
      "Ngày 15/10/2026, Công an xã Đakrông phối hợp cùng nhà trường và đơn vị hướng dẫn lái xe an toàn tổ chức buổi tuyên truyền pháp luật về trật tự an toàn giao thông và phòng chống tội phạm học đường.",
      "Tính từ đầu năm học, đơn vị đã triển khai tại 3 trường học trên địa bàn với hơn 1.625 lượt học sinh tham gia, ký cam kết chấp hành nghiêm quy định giao thông và nói không với bạo lực học đường.",
    ],
    category: "LEGAL",
    date: "15/10/2026",
    views: 387,
    author: "Tổ CSKV",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },

  // GENERAL (1)
  {
    slug: "huong-dan-su-dung-tien-ich-so-va-tra-cuu-tthc-vneid",
    title:
      "Hướng dẫn người dân sử dụng tiện ích số và tra cứu thủ tục hành chính trên ứng dụng VNeID",
    excerpt:
      "Người dân có thể thực hiện thông báo lưu trú, đăng ký tạm trú, theo dõi tình trạng hồ sơ cư trú và phản ánh ANTT trực tuyến ngay trên điện thoại thông minh.",
    content: [
      "Nhằm cắt giảm thời gian đi lại cho bà con các thôn bản, Công an xã Đakrông hướng dẫn người dân khai thác các tiện ích thiết yếu đã tích hợp sẵn trên ứng dụng VNeID.",
      "Chỉ với tài khoản định danh điện tử mức 2, công dân có thể thay thế nhiều loại giấy tờ bản giấy khi giao dịch hành chính và tiếp cận nhanh chóng Cổng Dịch vụ công Bộ Công an.",
    ],
    category: "GENERAL",
    date: "18/12/2026",
    views: 215,
    author: "Ban Biên tập",
    image: "/images/real/vneid-3.jpg",
  },

  // LOCAL (1)
  {
    slug: "xa-dakrong-giu-vung-dia-ban-an-toan-ve-antt",
    title:
      "Xã Đakrông giữ vững địa bàn an toàn về an ninh trật tự, tạo đà phát triển kinh tế - xã hội",
    excerpt:
      "Sự đồng thuận của nhân dân 11 thôn, bản cùng tinh thần bám sát cơ sở của lực lượng Công an xã là nền tảng giữ vững bình yên trên tuyến Quốc lộ 9.",
    content: [
      "Trong năm 2026, tình hình an ninh chính trị và trật tự an toàn xã hội tại xã Đakrông tiếp tục được giữ vững ổn định.",
      "Nhiều mô hình tự quản về an ninh trật tự được duy trì hiệu quả, góp phần phục vụ phát triển kinh tế - xã hội và xây dựng đời sống văn hóa tại địa phương.",
    ],
    category: "LOCAL",
    date: "14/12/2026",
    views: 243,
    author: "UBND - CAX",
    image: "/images/real/cover-cau-dakrong.jpg",
  },

  // PROVINCIAL (1)
  {
    slug: "cong-an-tinh-quang-tri-day-manh-chuyen-doi-so-dich-vu-cong",
    title:
      "Công an tỉnh Quảng Trị đẩy mạnh chuyển đổi số, nâng cao chất lượng phục vụ nhân dân tại cơ sở",
    excerpt:
      "Tỷ lệ hồ sơ dịch vụ công trực tuyến trong toàn lực lượng Công an tỉnh tiếp tục tăng trưởng bền vững, minh bạch quy trình và rút ngắn thời gian giải quyết.",
    content: [
      "Công an tỉnh Quảng Trị đang tích cực triển khai các mô hình cổng thông tin điện tử cấp xã, trợ lý số và hộp thư phản ánh trực tuyến nhằm tạo thuận lợi tối đa cho người dân.",
      "Các đơn vị cơ sở được yêu cầu nêu cao tinh thần trách nhiệm và hướng dẫn tận tình đối với người lớn tuổi khi thực hiện thủ tục trực tuyến.",
    ],
    category: "PROVINCIAL",
    date: "23/12/2026",
    views: 289,
    author: "CTV Tỉnh",
    image: "/images/real/hoi-nghi-2.jpg",
  },

  // DOMESTIC (1)
  {
    slug: "bo-cong-an-trien-khai-dot-cao-diem-bao-dam-antt-tet-2027",
    title:
      "Bộ Công an triển khai đợt cao điểm bảo đảm an ninh, trật tự trên phạm vi toàn quốc dịp Tết 2027",
    excerpt:
      "Tập trung đấu tranh quyết liệt với tội phạm hình sự, ma túy, công nghệ cao và bảo đảm tuyệt đối an toàn cho nhân dân vui xuân, đón Tết.",
    content: [
      "Bộ Công an đã phát động đợt cao điểm tấn công, trấn áp tội phạm trên toàn quốc với tinh thần chủ động, phòng ngừa từ sớm, từ xa.",
      "Công an các địa phương đồng loạt ra quân tăng cường tuần tra vũ trang, giữ vững trật tự an toàn giao thông và phòng chống cháy nổ.",
    ],
    category: "DOMESTIC",
    date: "24/12/2026",
    views: 421,
    author: "Thông tấn xã",
    image: "/images/real/hoi-nghi-3.jpg",
  },
];

export function getLatestNews(limit = 10): NewsArticle[] {
  return [...NEWS_ARTICLES].slice(0, limit);
}

export function getNewsByCategory(category: NewsCategoryKey): NewsArticle[] {
  return NEWS_ARTICLES.filter((a) => a.category === category);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}
