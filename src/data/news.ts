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
 * 11 bài viết được đối chiếu chính xác giữa nội dung, chuyên mục và từng bức ảnh thực tế
 * từ Fanpage Công an xã Đakrông (https://www.facebook.com/caxdakrong.quangtri).
 * Admin có thể đăng thêm bài mới trực tiếp tại /admin.
 */
export const NEWS_ARTICLES: NewsArticle[] = [
  // ACTIVITIES (2)
  {
    slug: "cong-an-xa-dakrong-kich-hoat-1825-tai-khoan-an-sinh-vneid",
    title:
      "Công an xã Đakrông kích hoạt 1.825 tài khoản an sinh xã hội trên ứng dụng VNeID",
    excerpt:
      "Từ ngày 13/12 đến 23/12/2026, Công an xã Đakrông đã huy động 220 lượt cán bộ, chiến sĩ xuống trực tiếp 11 thôn hỗ trợ bà con kích hoạt 1.825 tài khoản an sinh xã hội trên VNeID.",
    content: [
      "Thực hiện Đề án 06 của Chính phủ về phát triển ứng dụng dữ liệu dân cư, định danh và xác thực điện tử, từ ngày 13/12 đến 23/12/2026, Công an xã Đakrông (tỉnh Quảng Trị) đã đồng loạt ra quân tại 11/11 thôn trên địa bàn.",
      "Cán bộ, chiến sĩ đã trực tiếp ngồi cùng người dân tại từng hộ gia đình để hướng dẫn thao tác đăng nhập, xác thực thông tin và kích hoạt thành công 1.825 tài khoản an sinh xã hội trên ứng dụng VNeID.",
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
      "Hội nghị có sự tham dự, chỉ đạo của Đại tá Nguyễn Viết Ánh (Phó Giám đốc Công an tỉnh Quảng Trị) và đồng chí Hồ Văn Dương (Bí thư Đảng ủy, Chủ tịch HĐND xã Đakrông).",
    content: [
      "Ngày 17/12/2026, Công an xã Đakrông long trọng tổ chức Hội nghị tổng kết công tác Công an năm 2026 và triển khai chương trình công tác năm 2027.",
      "Hội nghị vinh dự đón tiếp Đại tá Nguyễn Viết Ánh — Phó Giám đốc Công an tỉnh Quảng Trị, đồng chí Hồ Văn Dương — Bí thư Đảng ủy, Chủ tịch HĐND xã Đakrông cùng đông đảo cán bộ, chiến sĩ đơn vị.",
      "Các đại biểu đã đánh giá toàn diện kết quả bảo đảm an ninh trật tự địa bàn, cải cách hành chính, triển khai Đề án 06 và thống nhất các nhiệm vụ trọng tâm trong năm 2027.",
    ],
    category: "ACTIVITIES",
    date: "17/12/2026",
    views: 386,
    author: "Công an xã Đakrông",
    image: "/images/real/hoi-nghi-1.jpg",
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
      "Các tổ công tác và phương tiện dẫn đoàn được bố trí nghiêm túc ngay từ sớm tại khuôn viên Trường Phổ thông nội trú Tiểu học và THCS Đakrông, bảo đảm buổi làm việc diễn ra an toàn tuyệt đối.",
    ],
    category: "SECURITY",
    date: "21/10/2026",
    views: 294,
    author: "Tổ Tổng hợp",
    image: "/images/real/bao-ve-antt.jpg",
  },

  // GOOD_DEEDS (2)
  {
    slug: "bieu-duong-khen-thuong-quoc-phong-an-ninh-xa-dakrong-2026",
    title:
      "Biểu dương, khen thưởng 5 tập thể và 10 cá nhân xuất sắc trong công tác Quốc phòng – An ninh xã Đakrông năm 2026",
    excerpt:
      "Tại Hội nghị tổng kết công tác Quốc phòng – An ninh ngày 10/12/2026, lãnh đạo xã Đakrông đã trao Giấy khen ghi nhận những đóng góp tiêu biểu trong phong trào bảo vệ an ninh Tổ quốc.",
    content: [
      "Tại Hội nghị tổng kết công tác Quốc phòng – An ninh năm 2026 và triển khai nhiệm vụ năm 2027, UBND xã Đakrông đã long trọng trao tặng Giấy khen cho 5 tập thể và 10 cá nhân có thành tích xuất sắc.",
      "Những gương điển hình tiên tiến này đã có nhiều đóng góp thiết thực trong công tác giữ gìn an ninh trật tự, phòng chống tội phạm và xây dựng thế trận quốc phòng toàn dân vững chắc tại cơ sở.",
    ],
    category: "GOOD_DEEDS",
    date: "10/12/2026",
    views: 318,
    author: "Ban Biên tập",
    image: "/images/real/khen-thuong.jpg",
  },
  {
    slug: "bat-chap-mua-gio-can-bo-ho-tro-nguoi-dan-vneid",
    title:
      "Bất chấp mưa gió, cán bộ Công an xã Đakrông xuống từng thôn hỗ trợ người dân kích hoạt định danh điện tử VNeID",
    excerpt:
      "Tinh thần 'Vì nhân dân phục vụ' được cán bộ, chiến sĩ cụ thể hóa bằng những chuyến đi tận nhà dưới trời mưa rét, trực tiếp hướng dẫn bà con sử dụng tài khoản VNeID.",
    content: [
      "Trong điều kiện thời tiết mưa lạnh vùng cao, các tổ công tác Cảnh sát khu vực Công an xã Đakrông vẫn kiên trì bám địa bàn, đến từng hộ dân kiểm tra và hỗ trợ hoàn thiện hồ sơ định danh điện tử VNeID.",
      "Sự tận tụy, gần gũi của cán bộ, chiến sĩ đã nhận được sự đồng tình và tin tưởng lớn từ nhân dân các thôn, bản.",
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
      "Tuyên truyền pháp luật về trật tự an toàn giao thông đường bộ tại Trường PTDTBT TH&THCS Đakrông",
    excerpt:
      "Cán bộ Công an xã trực tiếp giao lưu, hướng dẫn kỹ năng tham gia giao thông an toàn và đội mũ bảo hiểm đúng cách cho học sinh; toàn xã đã có 1.625 học sinh ký cam kết chấp hành pháp luật.",
    content: [
      "Ngày 15/10/2026, Công an xã Đakrông phối hợp với Trường PTDTBT TH&THCS Đakrông tổ chức buổi ngoại khóa tuyên truyền pháp luật về trật tự, an toàn giao thông đường bộ.",
      "Bằng hình thức hỏi – đáp trực quan sinh động ngay tại sân trường, các em học sinh được trang bị kỹ năng phòng tránh tai nạn giao thông, quy định đội mũ bảo hiểm và văn hóa giao thông học đường.",
      "Tính từ đầu năm học, đơn vị đã triển khai tại 3 trường học trên địa bàn với 1.625 học sinh tham gia ký cam kết chấp hành pháp luật.",
    ],
    category: "LEGAL",
    date: "15/10/2026",
    views: 387,
    author: "Tổ CSKV",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },

  // GENERAL (1)
  {
    slug: "di-tung-ngo-go-tung-nha-ho-tro-dong-bao-tien-ich-so",
    title:
      "Đi từng ngõ, gõ từng nhà: Hỗ trợ đồng bào các thôn, bản tiếp cận dịch vụ công trực tuyến và tiện ích số",
    excerpt:
      "Cán bộ Công an xã mang máy móc, biểu mẫu xuống tận sân nhà bà con để rà soát dữ liệu cư trú, hướng dẫn sử dụng tiện ích số và tra cứu thủ tục hành chính thuận tiện.",
    content: [
      "Để giúp bà con ở các thôn, bản giảm bớt thời gian đi lại khi giải quyết thủ tục hành chính, Công an xã Đakrông thường xuyên tổ chức các tổ công tác lưu động làm việc trực tiếp tại khu dân cư.",
      "Tại đây, cán bộ vừa hướng dẫn đăng ký thông tin trên VNeID, vừa giải đáp thắc mắc về cư trú, căn cước và cảnh giác trước các thủ đoạn lừa đảo trực tuyến.",
    ],
    category: "GENERAL",
    date: "18/12/2026",
    views: 215,
    author: "Ban Biên tập",
    image: "/images/real/vneid-3.jpg",
  },

  // LOCAL (2)
  {
    slug: "ubnd-xa-dakrong-tong-ket-quoc-phong-an-ninh-2026",
    title:
      "UBND xã Đakrông tổ chức Hội nghị tổng kết công tác Quốc phòng – An ninh năm 2026, triển khai nhiệm vụ năm 2027",
    excerpt:
      "Toàn cảnh hội nghị tại hội trường UBND xã với sự tham dự của lãnh đạo Đảng ủy, chính quyền, lực lượng Công an, Quân sự xã và đại diện các thôn, bản trên địa bàn.",
    content: [
      "Ngày 10/12/2026, UBND xã Đakrông tổ chức Hội nghị tổng kết công tác Quốc phòng – An ninh năm 2026 và triển khai nhiệm vụ năm 2027.",
      "Hội nghị đánh giá cao sự phối hợp nhịp nhàng giữa Công an xã, Quân sự xã và các tổ bảo vệ an ninh trật tự ở cơ sở trong việc giữ vững bình yên địa bàn 11 thôn, bản suốt năm qua.",
    ],
    category: "LOCAL",
    date: "10/12/2026",
    views: 274,
    author: "UBND - CAX",
    image: "/images/real/hoi-nghi-2.jpg",
  },
  {
    slug: "phat-bieu-chi-dao-hoi-nghi-quoc-phong-an-ninh-dakrong-2026",
    title:
      "Phát biểu chỉ đạo tại Hội nghị tổng kết công tác Quốc phòng – An ninh năm 2026 xã Đakrông",
    excerpt:
      "Đồng chí Hoàng Y Lê Va (Phó Bí thư Thường trực Đảng ủy xã Đakrông) nhấn mạnh yêu cầu chủ động nắm chắc tình hình cơ sở, không để phát sinh điểm nóng về ANTT trong năm 2027.",
    content: [
      "Phát biểu chỉ đạo tại hội nghị ngày 10/12/2026, đồng chí Hoàng Y Lê Va — Phó Bí thư Thường trực Đảng ủy xã Đakrông đã biểu dương tinh thần trách nhiệm của lực lượng vũ trang xã trong năm 2026.",
      "Đồng chí đề nghị các lực lượng tiếp tục phát huy vai trò nòng cốt, đẩy mạnh tuyên truyền pháp luật tại vùng đồng bào dân tộc thiểu số và bảo đảm an toàn tuyệt đối dịp Tết Nguyên đán sắp tới.",
    ],
    category: "LOCAL",
    date: "10/12/2026",
    views: 198,
    author: "UBND - CAX",
    image: "/images/real/hoi-nghi-3.jpg",
  },

  // PROVINCIAL (1)
  {
    slug: "giu-vung-binh-yen-tuyen-quoc-lo-9-va-khu-vuc-cau-dakrong",
    title:
      "Giữ vững bình yên tuyến Quốc lộ 9 và khu vực Cầu Đakrông, góp phần phát triển kinh tế – xã hội tỉnh Quảng Trị",
    excerpt:
      "Nằm trên trục giao thông huyết mạch Quốc lộ 9 của tỉnh Quảng Trị, khu vực Cầu Đakrông luôn được các lực lượng chức năng chú trọng bảo đảm an ninh trật tự và an toàn giao thông.",
    content: [
      "Cầu Đakrông và tuyến Quốc lộ 9 giữ vai trò huyết mạch kết nối giao thương, du lịch miền Tây tỉnh Quảng Trị với khu vực biên giới.",
      "Lực lượng Công an tỉnh Quảng Trị cùng Công an các xã dọc tuyến luôn tăng cường tuần tra kiểm soát, phòng ngừa tai nạn giao thông, bảo đảm bình yên cho nhân dân và du khách.",
    ],
    category: "PROVINCIAL",
    date: "23/12/2026",
    views: 289,
    author: "CTV Tỉnh",
    image: "/images/real/cover-cau-dakrong.jpg",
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
    image: "/images/news-8.svg",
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
