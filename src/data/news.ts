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

export const NEWS_ARTICLES: NewsArticle[] = [
  // ACTIVITIES (4)
  {
    slug: "cong-an-xa-darkong-trien-khai-chuong-trinh-cong-tac-nam-2026",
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
    slug: "tuyen-truyen-atgt-va-huong-dan-vneid-tai-cac-thon-ban",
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
    slug: "ra-quan-dot-cao-diem-tan-cong-tran-ap-toi-pham-dip-cuoi-nam",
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
  {
    slug: "kiem-tra-an-toan-phong-chay-chua-chay-khu-dan-cu",
    title:
      "Công an xã Đakrông phối hợp bảo đảm an ninh, an toàn tuyệt đối đoàn công tác của Phó Thủ tướng Chính phủ",
    excerpt:
      "100% quân số Công an xã phối hợp cùng lực lượng Quân sự xã và Đồn Biên phòng Ba Nang triển khai phương án bảo vệ an toàn tại Trường Phổ thông nội trú TH&THCS Đakrông.",
    content: [
      "Ngày 21/10/2026, Công an xã Đakrông đã huy động tối đa lực lượng phối hợp chặt chẽ với Ban Chỉ huy Quân sự xã và Đồn Biên phòng Ba Nang bảo đảm an ninh, trật tự, an toàn giao thông phục vụ đoàn công tác của Phó Thủ tướng Chính phủ Lê Tiến Châu.",
      "Các chốt tuần tra, phân luồng được triển khai nghiêm túc từ sớm, bảo đảm buổi làm việc diễn ra an toàn, trang trọng và thuận lợi.",
    ],
    category: "ACTIVITIES",
    date: "21/10/2026",
    views: 294,
    author: "Tổ Tổng hợp",
    image: "/images/real/bao-ve-antt.jpg",
  },

  // SECURITY (4)
  {
    slug: "canh-giac-thu-doan-lua-dao-tuyen-dung-viec-lam-online",
    title:
      "Cảnh giác với thủ đoạn lừa đảo tuyển dụng việc làm online, cộng tác viên nhận hoa hồng cao",
    excerpt:
      "Thời gian gần đây xuất hiện nhiều đối tượng giả mạo doanh nghiệp, mời gọi làm nhiệm vụ trực tuyến tại nhà để chiếm đoạt tiền của người dân.",
    content: [
      "Công an xã Đakrông cảnh báo người dân, đặc biệt là học sinh, sinh viên và lao động tự do cần nâng cao cảnh giác trước các lời mời gọi làm việc nhẹ lương cao trên mạng xã hội.",
      "Thủ đoạn phổ biến là các đối tượng cho nạn nhân hưởng hoa hồng nhỏ ở những nhiệm vụ đầu, sau đó yêu cầu chuyển khoản số tiền lớn để mở khóa nhiệm vụ rồi khóa tài khoản, cắt liên lạc.",
      "Khi phát hiện dấu hiệu nghi vấn hoặc đã chuyển tiền, người dân tuyệt đối không tiếp tục chuyển thêm để 'chuộc tiền' và báo ngay cho Công an xã để được hướng dẫn xử lý.",
    ],
    category: "SECURITY",
    date: "23/12/2026",
    views: 498,
    author: "Tổ PCTP",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },
  {
    slug: "tang-cuong-tuan-tra-dem-phong-chong-trom-cap-tai-san",
    title:
      "Tăng cường tuần tra đêm khép kín địa bàn, kịp thời phòng ngừa trộm cắp tài sản tại khu dân cư",
    excerpt:
      "Lực lượng Công an xã phối hợp Tổ bảo vệ ANTT cơ sở duy trì tuần tra từ 22h đến 4h sáng tại các tuyến đường trọng điểm và khu vực giáp ranh.",
    content: [
      "Nhằm ngăn chặn tội phạm lợi dụng đêm khuya sơ hở để trộm cắp xe máy, nông sản và tài sản giá trị, Công an xã Đakrông đã bố trí các tổ tuần tra lưu động khép kín địa bàn.",
      "Người dân được khuyến cáo chủ động gia cố khóa cửa, lắp đặt camera an ninh hướng ra đường giao thông và đưa phương tiện vào nơi an toàn trước khi nghỉ ngơi.",
    ],
    category: "SECURITY",
    date: "20/12/2026",
    views: 276,
    author: "Tổ CSKV",
    image: "/images/real/bao-ve-antt.jpg",
  },
  {
    slug: "canh-bao-gia-mao-cong-an-goi-dien-yeu-cau-cap-nhat-vneid",
    title:
      "Cảnh báo thủ đoạn giả danh cán bộ Công an gọi điện yêu cầu cài đặt ứng dụng lạ cập nhật VNeID",
    excerpt:
      "Cơ quan Công an khẳng định không bao giờ gửi đường link lạ qua tin nhắn, Zalo hay yêu cầu cung cấp mã OTP để cập nhật định danh điện tử.",
    content: [
      "Nhiều đối tượng lừa đảo đã giả danh cán bộ Công an xã, gọi điện thông báo thông tin căn cước bị sai lệch và gửi đường dẫn tải file APK giả mạo dịch vụ công.",
      "Nếu người dân cài đặt ứng dụng giả mạo và cấp quyền truy cập, kẻ gian có thể chiếm quyền điều khiển điện thoại và rút sạch tiền trong tài khoản ngân hàng.",
      "Mọi thủ tục liên quan đến định danh điện tử chỉ thực hiện trực tiếp tại trụ sở Công an xã hoặc tải ứng dụng VNeID chính thức trên App Store / Google Play.",
    ],
    category: "SECURITY",
    date: "17/12/2026",
    views: 412,
    author: "Ban Biên tập",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },
  {
    slug: "tuyen-truyen-phong-chong-tin-dung-den-vay-tien-qua-app",
    title:
      "Chủ động nhận diện và phòng ngừa hoạt động 'tín dụng đen', vay tiền trực tuyến trái phép",
    excerpt:
      "Người dân khi có nhu cầu vay vốn sản xuất nên tìm đến ngân hàng chính sách hoặc tổ chức tín dụng hợp pháp thay vì các ứng dụng không rõ nguồn gốc.",
    content: [
      "Các ứng dụng cho vay nhanh qua mạng thường tính lãi suất cắt cổ và phí phạt bất hợp lý, dẫn đến nguy cơ bị đe dọa, quấy rối danh bạ khi chậm trả.",
      "Nếu phát hiện đối tượng phát tờ rơi cho vay hoặc đòi nợ gây mất ANTT, đề nghị bà con cung cấp hình ảnh, số điện thoại qua Hộp thư ANTT trực tuyến của xã.",
    ],
    category: "SECURITY",
    date: "14/12/2026",
    views: 193,
    author: "Tổ PCTP",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },

  // GOOD_DEEDS (4)
  {
    slug: "cong-an-xa-darkong-tham-tang-qua-hoc-sinh-vuot-kho",
    title:
      "Công an xã Đakrông thăm hỏi, trao tặng quà cho các em học sinh có hoàn cảnh khó khăn dịp cuối năm",
    excerpt:
      "Những phần quà ấm áp gồm sách vở, áo ấm và nhu yếu phẩm đã được cán bộ, chiến sĩ trao tận tay các em nhỏ vượt khó học giỏi trên địa bàn xã.",
    content: [
      "Hưởng ứng phong trào 'Toàn dân đoàn kết, lá lành đùm lá rách', Chi đoàn Công an xã Đakrông đã vận động đóng góp và trao tặng 25 suất quà cho các hộ gia đình khó khăn và học sinh vươn lên trong học tập.",
      "Hoạt động ý nghĩa này không chỉ góp phần chia sẻ khó khăn cùng bà con mà còn thắt chặt thêm tình cảm gắn bó giữa lực lượng Công an cơ sở với nhân dân.",
    ],
    category: "GOOD_DEEDS",
    date: "21/12/2026",
    views: 268,
    author: "Chi đoàn CAX",
    image: "/images/real/vneid-2.jpg",
  },
  {
    slug: "nhat-duoc-vi-tien-va-giay-to-tuy-than-tra-lai-nguoi-danh-roi",
    title:
      "Cán bộ Công an xã Đakrông nhanh chóng xác minh, trao trả tài sản và giấy tờ cho người dân đánh rơi",
    excerpt:
      "Chỉ sau 2 giờ tiếp nhận chiếc ví do người dân nhặt được, tổ trực ban đã liên hệ và bàn giao đầy đủ tài sản cho chủ sở hữu.",
    content: [
      "Khoảng 15h ngày 18/12/2026, một công dân trên địa bàn đã mang chiếc ví chứa nhiều giấy tờ tùy thân và tiền mặt đến trụ sở Công an xã giao nộp.",
      "Nhờ khai thác hệ thống dữ liệu cư trú và thông báo trên nhóm Zalo ANTT, Công an xã đã sớm tìm được người đánh rơi và tiến hành trao trả theo đúng quy định.",
    ],
    category: "GOOD_DEEDS",
    date: "18/12/2026",
    views: 229,
    author: "Tổ Tổng hợp",
    image: "/images/real/vneid-2.jpg",
  },
  {
    slug: "ho-tro-lam-can-cuoc-tai-nha-cho-nguoi-cao-tuoi",
    title:
      "Mang máy thu nhận hồ sơ đến tận nhà hỗ trợ cấp căn cước cho người già yếu, đi lại khó khăn",
    excerpt:
      "Tinh thần 'Vì nhân dân phục vụ' tiếp tục được cán bộ Công an xã cụ thể hóa bằng những chuyến đi đến từng thôn bản vùng xa.",
    content: [
      "Nhằm đảm bảo mọi công dân đều có đầy đủ giấy tờ pháp lý để hưởng chế độ an sinh xã hội và bảo hiểm y tế, đơn vị đã bố trí tổ công tác lưu động đến tận nhà hỗ trợ người cao tuổi và người khuyết tật.",
      "Nhiều gia đình bày tỏ sự xúc động và cảm ơn tinh thần trách nhiệm, tận tụy của các cán bộ, chiến sĩ.",
    ],
    category: "GOOD_DEEDS",
    date: "13/12/2026",
    views: 311,
    author: "Tổ CSKV",
    image: "/images/real/vneid-2.jpg",
  },
  {
    slug: "mo-hinh-khu-dan-cu-tu-quan-an-ninh-trat-tu-hieu-qua",
    title:
      "Nhân rộng mô hình 'Khu dân cư tự quản về an ninh trật tự' tại các thôn, bản kiểu mẫu",
    excerpt:
      "Nhờ phát huy vai trò của già làng, trưởng bản và tổ hòa giải cơ sở, nhiều mâu thuẫn nhỏ đã được giải quyết ổn thỏa từ sớm.",
    content: [
      "Mô hình tự quản an ninh trật tự đã giúp huy động sức mạnh của toàn thể cộng đồng trong việc giữ gìn bình yên thôn xóm, phòng ngừa tội phạm và bài trừ hủ tục lạc hậu.",
      "Thời gian tới, Công an xã sẽ tiếp tục nhân rộng mô hình này kết hợp hệ thống 'Camera an ninh' tại các điểm giao cắt trọng yếu.",
    ],
    category: "GOOD_DEEDS",
    date: "09/12/2026",
    views: 174,
    author: "Ban Biên tập",
    image: "/images/real/vneid-2.jpg",
  },

  // LEGAL (4)
  {
    slug: "ban-xe-khong-thu-hoi-dang-ky-bien-so-muc-phat-den-6-trieu",
    title:
      "Bán xe không làm thủ tục thu hồi đăng ký, biển số: Có thể bị xử phạt hành chính lên đến 6 triệu đồng",
    excerpt:
      "Quy định mới về đăng ký, quản lý phương tiện gắn với định danh chủ xe yêu cầu chủ cũ thực hiện thu hồi biển số khi chuyển nhượng.",
    content: [
      "Theo quy định pháp luật hiện hành về đăng ký xe và xử phạt vi phạm hành chính trong lĩnh vực giao thông đường bộ, biển số xe được cấp và quản lý theo mã định danh của chủ xe.",
      "Khi bán, tặng cho xe, chủ xe phải giữ lại chứng nhận đăng ký, biển số xe và nộp cho cơ quan đăng ký xe để làm thủ tục thu hồi trong thời hạn 30 ngày.",
      "Việc không thực hiện thu hồi có thể dẫn đến mức phạt tiền cao và phát sinh trách nhiệm pháp lý nếu phương tiện liên quan đến tai nạn hoặc vi phạm giao thông.",
    ],
    category: "LEGAL",
    date: "22/12/2026",
    views: 387,
    author: "Tổ CSKV",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },
  {
    slug: "diem-moi-luat-can-cuoc-va-loi-ich-tich-hop-vneid",
    title:
      "Những điểm mới đáng chú ý của Luật Căn cước và lợi ích khi tích hợp thông tin vào ứng dụng VNeID",
    excerpt:
      "Công dân được cấp thẻ Căn cước từ dưới 14 tuổi khi có nhu cầu và tích hợp nhiều loại giấy tờ thiết yếu trên không gian số.",
    content: [
      "Luật Căn cước mang lại nhiều cải cách quan trọng nhằm đơn giản hóa giấy tờ cho người dân, doanh nghiệp và nâng cao hiệu quả quản lý dân cư.",
      "Thẻ Căn cước tích hợp thông tin thẻ bảo hiểm y tế, sổ bảo hiểm xã hội, giấy phép lái xe giúp giảm thiểu việc mang theo nhiều loại giấy tờ khi giao dịch.",
    ],
    category: "LEGAL",
    date: "18/12/2026",
    views: 256,
    author: "Tổ Tổng hợp",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },
  {
    slug: "quy-dinh-moi-ve-dang-ky-tam-tru-tam-vang-truc-tuyen",
    title:
      "Hướng dẫn người dân thực hiện đăng ký tạm trú, thông báo lưu trú nhanh chóng trên Cổng dịch vụ công",
    excerpt:
      "Chủ cơ sở lưu trú và hộ gia đình có thể thông báo lưu trú trực tuyến 24/7 qua VNeID mà không cần đến trực tiếp trụ sở.",
    content: [
      "Việc đăng ký tạm trú và thông báo lưu trú giúp bảo vệ quyền lợi hợp pháp của người dân đồng thời hỗ trợ giữ gìn ANTT tại khu dân cư.",
      "Người dân chỉ cần đăng nhập VNeID, chọn mục Dịch vụ khác -> Thông báo lưu trú và nhập đầy đủ thông tin khách lưu trú theo hướng dẫn.",
    ],
    category: "LEGAL",
    date: "14/12/2026",
    views: 218,
    author: "Tổ CSKV",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },
  {
    slug: "tuyen-truyen-luat-an-ninh-mang-va-bao-ve-du-lieu-ca-nhan",
    title:
      "Nâng cao ý thức chấp hành Luật An ninh mạng, không chia sẻ tin giả chưa kiểm chứng",
    excerpt:
      "Hành vi đăng tải, chia sẻ thông tin sai sự thật gây hoang mang dư luận có thể bị xử phạt vi phạm hành chính hoặc truy cứu trách nhiệm hình sự.",
    content: [
      "Mỗi công dân khi tham gia mạng xã hội cần kiểm chứng nguồn tin chính thống trước khi bình luận, chia sẻ bài viết.",
      "Tuyệt đối không đăng tải công khai hình ảnh CCCD, giấy tờ ngân hàng, biển số xe hoặc thông tin đời tư của bản thân và người khác lên mạng.",
    ],
    category: "LEGAL",
    date: "10/12/2026",
    views: 195,
    author: "Ban Biên tập",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },

  // GENERAL (4)
  {
    slug: "huong-dan-nhan-dien-va-xu-ly-su-co-dien-mua-mua-bao",
    title:
      "Chủ động phòng tránh tai nạn điện, sạt lở đất và ngập lụt trong mùa mưa rét khu vực miền núi",
    excerpt:
      "UBND và Công an xã khuyến cáo bà con kiểm tra hệ thống dây dẫn điện, hạn chế đi qua ngầm tràn khi nước dâng cao.",
    content: [
      "Trong điều kiện thời tiết diễn biến phức tạp, Công an xã Đakrông phối hợp lực lượng tại chỗ thường trực ứng phó thiên tai, sẵn sàng hỗ trợ người dân di dời khi cần thiết.",
      "Bà con cần theo dõi bản tin dự báo thời tiết thường xuyên và không vớt củi, đánh cá tại sông suối khi có lũ lớn.",
    ],
    category: "GENERAL",
    date: "21/12/2026",
    views: 162,
    author: "Ban Biên tập",
    image: "/images/real/cover-cau-dakrong.jpg",
  },
  {
    slug: "lich-tiep-cong-dan-giai-quyet-tthc-thang-12",
    title:
      "Thông báo lịch tiếp công dân và giải quyết thủ tục hành chính tại trụ sở Công an xã Đakrông",
    excerpt:
      "Đơn vị duy trì tiếp nhận hồ sơ hành chính từ thứ Hai đến thứ Sáu và trực ban chiến đấu 24/7 tất cả các ngày trong tuần.",
    content: [
      "Giờ hành chính buổi sáng từ 07h30 đến 11h30, buổi chiều từ 13h30 đến 17h00. Ngoài giờ hành chính, cán bộ trực ban luôn sẵn sàng tiếp nhận tin báo khẩn cấp về ANTT.",
      "Người dân có thể tra cứu trước thành phần hồ sơ tại chuyên mục Thủ tục hành chính trên cổng thông tin để tiết kiệm thời gian đi lại.",
    ],
    category: "GENERAL",
    date: "15/12/2026",
    views: 204,
    author: "Tổ Tổng hợp",
    image: "/images/real/vneid-3.jpg",
  },
  {
    slug: "phat-dong-tham-gia-cuoc-thi-tim-hieu-phap-luat-truc-tuyen",
    title:
      "Phát động cán bộ và nhân dân tích cực hưởng ứng các cuộc thi tìm hiểu pháp luật trực tuyến năm 2026",
    excerpt:
      "Các cuộc thi về an toàn giao thông, an toàn không gian mạng và phòng cháy chữa cháy được tổ chức theo hình thức trắc nghiệm thuận tiện.",
    content: [
      "Việc tham gia các cuộc thi trực tuyến giúp mỗi người dân củng cố kiến thức pháp luật thiết thực và có cơ hội nhận nhiều giải thưởng ý nghĩa từ Ban tổ chức.",
    ],
    category: "GENERAL",
    date: "11/12/2026",
    views: 147,
    author: "Ban Biên tập",
    image: "/images/real/tuyen-truyen-atgt.jpg",
  },
  {
    slug: "dam-bao-ve-sinh-moi-truong-an-toan-thuc-pham-cuoi-nam",
    title:
      "Phối hợp kiểm tra công tác bảo đảm vệ sinh môi trường và an toàn thực phẩm tại các điểm chợ",
    excerpt:
      "Tăng cường tuyên truyền tiểu thương kinh doanh hàng hóa rõ nguồn gốc xuất xứ, không buôn bán thực phẩm không bảo đảm chất lượng.",
    content: [
      "Nhằm bảo vệ sức khỏe nhân dân dịp cuối năm và Tết Nguyên đán, lực lượng chức năng xã đẩy mạnh kiểm tra, nhắc nhở các cơ sở kinh doanh thực phẩm chấp hành nghiêm quy định.",
    ],
    category: "GENERAL",
    date: "07/12/2026",
    views: 121,
    author: "Tổ Tổng hợp",
    image: "/images/real/cover-cau-dakrong.jpg",
  },

  // LOCAL (4)
  {
    slug: "xay-dung-thon-ban-an-toan-ve-antt-o-xa-darkong",
    title:
      "Xã Darkong giữ vững danh hiệu địa bàn an toàn về an ninh trật tự, tạo đà phát triển kinh tế - xã hội",
    excerpt:
      "Sự đồng thuận của người dân các thôn, bản cùng tinh thần bám sát cơ sở của lực lượng Công an xã là nền tảng giữ vững bình yên địa bàn.",
    content: [
      "Trong năm 2026, tình hình an ninh chính trị và trật tự an toàn xã hội tại xã Đakrông tiếp tục được giữ vững ổn định.",
      "Nhiều hộ gia đình đã tích cực lắp đặt đèn chiếu sáng đường quê và tham gia nhóm Zalo ANTT để trao đổi thông tin cảnh giác kịp thời.",
    ],
    category: "LOCAL",
    date: "20/12/2026",
    views: 243,
    author: "UBND - CAX",
    image: "/images/real/cover-cau-dakrong.jpg",
  },
  {
    slug: "ra-mat-nhom-zalo-antt-ket-noi-cong-an-va-nhan-dan",
    title:
      "Phát huy hiệu quả nhóm Zalo kết nối an ninh trật tự giữa Công an xã Đakrông với từng hộ dân",
    excerpt:
      "Thông tin cảnh báo tội phạm, lịch làm thủ tục và thông báo khẩn được truyền tải nhanh chóng đến người dân qua điện thoại.",
    content: [
      "Từ khi triển khai nhóm Zalo ANTT, tốc độ tiếp nhận và xác minh phản ánh của bà con được rút ngắn rõ rệt, góp phần ngăn ngừa sớm nhiều nguy cơ mất trật tự.",
    ],
    category: "LOCAL",
    date: "16/12/2026",
    views: 185,
    author: "Tổ CSKV",
    image: "/images/real/cover-cau-dakrong.jpg",
  },
  {
    slug: "tuyen-truyen-giao-nop-vu-khi-vat-lieu-no-tai-ban-lang",
    title:
      "Vận động nhân dân tự giác giao nộp vũ khí, vật liệu nổ, công cụ hỗ trợ và súng tự chế",
    excerpt:
      "Nhiều hộ dân sau khi được giải thích quy định pháp luật đã tự nguyện giao nộp vật dụng nguy hiểm tại trụ sở Công an xã.",
    content: [
      "Việc tàng trữ, sử dụng vũ khí tự chế tiềm ẩn nguy cơ tai nạn nghiêm trọng và vi phạm pháp luật. Người dân tự giác giao nộp sẽ được bảo mật thông tin và không bị xử phạt.",
    ],
    category: "LOCAL",
    date: "12/12/2026",
    views: 168,
    author: "Tổ PCTP",
    image: "/images/real/cover-cau-dakrong.jpg",
  },
  {
    slug: "to-bao-ve-antt-co-so-tap-huan-nghiep-vu-nam-2026",
    title:
      "Tổ bảo vệ an ninh trật tự ở cơ sở tham gia tập huấn nâng cao kỹ năng tuần tra và xử lý tình huống",
    excerpt:
      "Nội dung tập huấn tập trung vào kỹ năng hòa giải mâu thuẫn, sơ cấp cứu, phòng cháy chữa cháy và phối hợp bảo vệ hiện trường.",
    content: [
      "Lực lượng bảo vệ ANTT cơ sở là cánh tay nối dài của Công an xã trong công tác bám nắm địa bàn, bảo vệ cuộc sống bình yên cho nhân dân.",
    ],
    category: "LOCAL",
    date: "08/12/2026",
    views: 139,
    author: "Ban Biên tập",
    image: "/images/real/cover-cau-dakrong.jpg",
  },

  // PROVINCIAL (4)
  {
    slug: "cong-an-tinh-quang-tri-day-manh-chuyen-doi-so-dich-vu-cong",
    title:
      "Công an tỉnh Quảng Trị đẩy mạnh chuyển đổi số, nâng cao chất lượng phục vụ nhân dân tại cơ sở",
    excerpt:
      "Tỷ lệ hồ sơ dịch vụ công trực tuyến trong toàn lực lượng Công an tỉnh tiếp tục tăng trưởng bền vững, rút ngắn thời gian giải quyết.",
    content: [
      "Công an tỉnh Quảng Trị đang tích cực nhân rộng các mô hình cổng thông tin điện tử cấp xã, trợ lý số và hộp thư phản ánh trực tuyến nhằm tạo thuận lợi tối đa cho người dân.",
      "Các đơn vị cơ sở được yêu cầu nêu cao tinh thần trách nhiệm, minh bạch hóa quy trình giải quyết thủ tục và hướng dẫn tận tình đối với người lớn tuổi.",
    ],
    category: "PROVINCIAL",
    date: "23/12/2026",
    views: 289,
    author: "CTV Tỉnh",
    image: "/images/real/hoi-nghi-2.jpg",
  },
  {
    slug: "quang-tri-tong-ket-phong-trao-toan-dan-bao-ve-antq-2026",
    title:
      "Tỉnh Quảng Trị tổng kết phong trào toàn dân bảo vệ an ninh Tổ quốc năm 2026",
    excerpt:
      "Nhiều tập thể, cá nhân tiêu biểu có thành tích xuất sắc trong công tác giữ gìn bình yên địa phương đã được biểu dương khen thưởng.",
    content: [
      "Phong trào toàn dân bảo vệ ANTQ trên địa bàn tỉnh Quảng Trị tiếp tục đi vào chiều sâu với hàng trăm mô hình tự quản hoạt động hiệu quả.",
    ],
    category: "PROVINCIAL",
    date: "19/12/2026",
    views: 196,
    author: "CTV Tỉnh",
    image: "/images/real/hoi-nghi-2.jpg",
  },
  {
    slug: "quang-tri-tang-cuong-kiem-soat-nong-do-con-cuoi-nam",
    title:
      "Cảnh sát giao thông toàn tỉnh Quảng Trị tăng cường chuyên đề kiểm soát nồng độ cồn, tốc độ",
    excerpt:
      "Thực hiện nghiêm phương châm 'Không có vùng cấm, không có ngoại lệ' nhằm kéo giảm tai nạn giao thông trên cả 3 tiêu chí.",
    content: [
      "Các tổ tuần tra sẽ tập trung kiểm tra vào các khung giờ cao điểm trên quốc lộ, tỉnh lộ và đường liên xã, góp phần xây dựng văn hóa 'Đã uống rượu bia - không lái xe'.",
    ],
    category: "PROVINCIAL",
    date: "15/12/2026",
    views: 234,
    author: "CTV Tỉnh",
    image: "/images/real/hoi-nghi-2.jpg",
  },
  {
    slug: "tap-huan-ky-nang-pccc-cho-truong-hoc-tren-dia-ban-tinh",
    title:
      "Tổ chức tập huấn kỹ năng phòng cháy, chữa cháy và thoát nạn cho học sinh các trường học",
    excerpt:
      "Giúp học sinh và giáo viên trang bị kỹ năng thực tế để chủ động bảo vệ an toàn khi có sự cố cháy nổ xảy ra.",
    content: [
      "Chương trình thu hút đông đảo học sinh tham gia thực hành sử dụng bình chữa cháy và kỹ năng di chuyển thoát khói an toàn.",
    ],
    category: "PROVINCIAL",
    date: "11/12/2026",
    views: 158,
    author: "CTV Tỉnh",
    image: "/images/real/hoi-nghi-2.jpg",
  },

  // DOMESTIC (4)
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
  {
    slug: "hoan-thien-he-sinh-thai-so-phuc-vu-nguoi-dan-tren-vneid",
    title:
      "Tiếp tục mở rộng tiện ích số trên ứng dụng VNeID, hướng tới cắt giảm tối đa giấy tờ thủ tục",
    excerpt:
      "Người dân cả nước có thể sử dụng nhiều dịch vụ công thiết yếu, tra cứu cư trú, lý lịch tư pháp trực tiếp trên một ứng dụng duy nhất.",
    content: [
      "Các bộ, ngành đang phối hợp đồng bộ cơ sở dữ liệu quốc gia về dân cư để mang lại trải nghiệm hành chính công thuận tiện, minh bạch và tiết kiệm chi phí xã hội.",
    ],
    category: "DOMESTIC",
    date: "20/12/2026",
    views: 318,
    author: "Thông tấn xã",
    image: "/images/real/hoi-nghi-3.jpg",
  },
  {
    slug: "khuyen-cao-toan-dan-phong-chong-toi-pham-cong-nghe-cao",
    title:
      "Khuyến cáo toàn dân nâng cao kỹ năng bảo mật thông tin cá nhân trước làn sóng lừa đảo công nghệ cao",
    excerpt:
      "Sử dụng xác thực hai lớp, kiểm tra kỹ danh tính người gọi và không chia sẻ mã OTP là những nguyên tắc an toàn cơ bản.",
    content: [
      "Trước sự phát triển nhanh của công nghệ giả mạo giọng nói và hình ảnh (Deepfake), mỗi người dân cần tạo thói quen gọi điện xác nhận qua kênh khác khi nhận yêu cầu chuyển tiền.",
    ],
    category: "DOMESTIC",
    date: "16/12/2026",
    views: 277,
    author: "Thông tấn xã",
    image: "/images/real/hoi-nghi-3.jpg",
  },
  {
    slug: "huong-toi-dai-hoi-thi-dua-yeu-nuoc-toan-quoc-lan-thu-xi",
    title:
      "Lực lượng Công an nhân dân thi đua lập thành tích chào mừng các sự kiện chính trị trọng đại của đất nước",
    excerpt:
      "Khắp các đơn vị trong toàn lực lượng sôi nổi triển khai phong trào thi đua 'Vì an ninh Tổ quốc' gắn với việc học tập và làm theo Bác.",
    content: [
      "Nhiều công trình, phần việc thanh niên hướng về cơ sở đã được triển khai hiệu quả, góp phần nâng cao đời sống và niềm tin của nhân dân.",
    ],
    category: "DOMESTIC",
    date: "12/12/2026",
    views: 205,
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
