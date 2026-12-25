export type ProcedureDomainKey =
  | "ALL"
  | "CU_TRU"
  | "CAN_CUOC"
  | "DANG_KY_XE"
  | "PCCC"
  | "XUAT_NHAP_CANH"
  | "VU_KHI"
  | "KD_DIEU_KIEN"
  | "CON_DAU"
  | "NOP_PHAT_GT";

export interface ProcedureDomain {
  key: ProcedureDomainKey;
  label: string;
}

export interface ProcedureItem {
  slug: string;
  code: string;
  domain: Exclude<ProcedureDomainKey, "ALL">;
  domainLabel: string;
  title: string;
  duration: string;
  fee: string;
  agency: string;
  onlineUrl: string;
  summary: string;
  steps: { title: string; detail: string }[];
  documents: string[];
  notes: string[];
}

export const PROCEDURE_DOMAINS: ProcedureDomain[] = [
  { key: "ALL", label: "Tất cả các lĩnh vực" },
  { key: "CU_TRU", label: "Quản lý cư trú" },
  { key: "CAN_CUOC", label: "Căn cước" },
  { key: "DANG_KY_XE", label: "Đăng ký phương tiện" },
  { key: "PCCC", label: "Phòng cháy chữa cháy" },
  { key: "XUAT_NHAP_CANH", label: "Xuất nhập cảnh" },
  { key: "VU_KHI", label: "Vũ khí, vật liệu nổ" },
  { key: "KD_DIEU_KIEN", label: "Đăng ký ngành nghề đầu tư KD có điều kiện" },
  { key: "CON_DAU", label: "Đăng ký quản lý con dấu" },
  { key: "NOP_PHAT_GT", label: "Nộp phạt vi phạm giao thông" },
];

export const PROCEDURES: ProcedureItem[] = [
  {
    slug: "dang-ky-thuong-tru",
    code: "1.005318",
    domain: "CU_TRU",
    domainLabel: "Quản lý cư trú",
    title: "Đăng ký thường trú tại Công an cấp xã",
    duration: "07 ngày làm việc",
    fee: "20.000đ (trực tiếp) / 10.000đ (trực tuyến)",
    agency: "Công an xã Darkong",
    onlineUrl: "https://dichvucong.bocongan.gov.vn",
    summary:
      "Thủ tục đăng ký nơi sinh sống ổn định, lâu dài của công dân tại chỗ ở hợp pháp trên địa bàn xã.",
    steps: [
      {
        title: "Bước 1: Chuẩn bị hồ sơ",
        detail:
          "Công dân chuẩn bị Tờ khai thay đổi thông tin cư trú (Mẫu CT01) và giấy tờ chứng minh chỗ ở hợp pháp.",
      },
      {
        title: "Bước 2: Nộp hồ sơ",
        detail:
          "Nộp trực tuyến qua Cổng Dịch vụ công Bộ Công an / ứng dụng VNeID hoặc nộp trực tiếp tại trụ sở Công an xã Darkong.",
      },
      {
        title: "Bước 3: Thẩm định và giải quyết",
        detail:
          "Cán bộ tiếp nhận kiểm tra tính hợp lệ, cấp Phiếu tiếp nhận hồ sơ và hẹn trả kết quả (nếu đầy đủ).",
      },
      {
        title: "Bước 4: Nhận kết quả",
        detail:
          "Thông tin thường trú được cập nhật trên Cơ sở dữ liệu quốc gia về dân cư và hiển thị trên VNeID.",
      },
    ],
    documents: [
      "Tờ khai thay đổi thông tin cư trú (Mẫu CT01).",
      "Giấy tờ, tài liệu chứng minh việc sở hữu chỗ ở hợp pháp (Sổ đỏ, hợp đồng mua bán, văn bản cho ở nhờ có xác nhận...).",
      "Ý kiến đồng ý của chủ hộ, chủ sở hữu chỗ ở hợp pháp (nếu đăng ký vào hộ hoặc chỗ ở của người khác).",
    ],
    notes: [
      "Khuyến khích nộp hồ sơ trực tuyến để được giảm 50% lệ phí và tiết kiệm thời gian đi lại.",
      "Trường hợp miễn lệ phí áp dụng cho hộ nghèo, người có công, người cao tuổi theo quy định hiện hành.",
    ],
  },
  {
    slug: "dang-ky-tam-tru",
    code: "1.005319",
    domain: "CU_TRU",
    domainLabel: "Quản lý cư trú",
    title: "Đăng ký tạm trú và gia hạn tạm trú",
    duration: "03 ngày làm việc",
    fee: "15.000đ (trực tiếp) / 7.000đ (trực tuyến)",
    agency: "Công an xã Darkong",
    onlineUrl: "https://dichvucong.bocongan.gov.vn",
    summary:
      "Áp dụng đối với công dân đến sinh sống, làm việc, học tập tại chỗ ở hợp pháp ngoài phạm vi đơn vị hành chính cấp xã nơi đã đăng ký thường trú từ 30 ngày trở lên.",
    steps: [
      {
        title: "Bước 1: Kê khai thông tin",
        detail:
          "Điền Mẫu CT01 trực tiếp hoặc khai biểu mẫu điện tử trên Cổng Dịch vụ công Bộ Công an.",
      },
      {
        title: "Bước 2: Gửi hồ sơ kèm giấy tờ chứng minh",
        detail:
          "Đính kèm bản chụp hợp đồng thuê nhà hoặc xác nhận đồng ý của chủ hộ cho tạm trú.",
      },
      {
        title: "Bước 3: Nhận kết quả xác nhận",
        detail:
          "Trong 03 ngày làm việc, cơ quan đăng ký cư trú thẩm định và cập nhật thông tin tạm trú lên hệ thống.",
      },
    ],
    documents: [
      "Tờ khai thay đổi thông tin cư trú (Mẫu CT01).",
      "Giấy tờ, tài liệu chứng minh chỗ ở hợp pháp (hợp đồng thuê, mượn, ở nhờ...).",
    ],
    notes: [
      "Thời hạn tạm trú tối đa là 02 năm và có thể gia hạn nhiều lần.",
      "Nên thực hiện gia hạn trước khi hết hạn tạm trú ít nhất 15 ngày.",
    ],
  },
  {
    slug: "cap-doi-cap-lai-the-can-cuoc",
    code: "1.011002",
    domain: "CAN_CUOC",
    domainLabel: "Căn cước",
    title: "Cấp, cấp đổi, cấp lại thẻ Căn cước và định danh điện tử VNeID",
    duration: "07 ngày làm việc",
    fee: "Theo quy định Thông tư Bộ Tài chính (Miễn phí khi đến tuổi đổi theo luật)",
    agency: "Công an xã Darkong / Bộ phận thu nhận căn cước",
    onlineUrl: "https://dichvucong.bocongan.gov.vn",
    summary:
      "Hướng dẫn đăng ký lịch hẹn cấp mới, cấp đổi do hết hạn/hư hỏng hoặc cấp lại thẻ Căn cước bị mất kèm kích hoạt VNeID mức 2.",
    steps: [
      {
        title: "Bước 1: Đăng ký lịch hẹn trực tuyến",
        detail:
          "Công dân có thể chọn thời gian, địa điểm thu nhận trên VNeID hoặc Cổng DVC Bộ Công an.",
      },
      {
        title: "Bước 2: Thu nhận thông tin sinh trắc học",
        detail:
          "Đến điểm thu nhận để chụp ảnh chân dung, lăn vân tay và thu nhận mống mắt theo quy định.",
      },
      {
        title: "Bước 3: Kiểm tra phiếu thông tin & nộp lệ phí",
        detail:
          "Đối chiếu kỹ họ tên, ngày sinh, quê quán trên Phiếu thu nhận thông tin trước khi ký xác nhận.",
      },
      {
        title: "Bước 4: Nhận thẻ Căn cước",
        detail:
          "Nhận trực tiếp tại cơ quan Công an hoặc qua dịch vụ bưu chính công ích đến tận nhà.",
      },
    ],
    documents: [
      "Thẻ CCCD/Căn cước cũ (đối với trường hợp cấp đổi).",
      "Giấy tờ chứng minh nội dung thay đổi (nếu có thay đổi hộ tịch chưa cập nhật trên CSDL dân cư).",
    ],
    notes: [
      "Người dưới 14 tuổi đi làm thẻ Căn cước cần có người đại diện hợp pháp đi cùng (hoặc nộp trực tuyến cho trẻ dưới 6 tuổi).",
    ],
  },
  {
    slug: "dang-ky-xe-mo-to-lan-dau-cap-xa",
    code: "1.002945",
    domain: "DANG_KY_XE",
    domainLabel: "Đăng ký phương tiện",
    title: "Đăng ký xe mô tô, xe gắn máy lần đầu tại Công an cấp xã",
    duration: "Không quá 02 ngày làm việc",
    fee: "Theo quy định về lệ phí đăng ký xe tại khu vực xã",
    agency: "Công an xã Darkong",
    onlineUrl: "https://dichvucong.bocongan.gov.vn",
    summary:
      "Thủ tục kê khai đăng ký xe máy lần đầu, bấm biển số định danh và cấp giấy chứng nhận đăng ký xe cho công dân cư trú trên địa bàn.",
    steps: [
      {
        title: "Bước 1: Kê khai trực tuyến",
        detail:
          "Đăng nhập VNeID / Cổng DVC Bộ Công an, điền giấy khai đăng ký xe và nhận mã hồ sơ trực tuyến.",
      },
      {
        title: "Bước 2: Đưa xe đến kiểm tra thực tế",
        detail:
          "Mang xe cùng bộ hồ sơ xe đến trụ sở Công an xã Darkong để cán bộ kiểm tra số khung, số máy.",
      },
      {
        title: "Bước 3: Bấm chọn biển số định danh",
        detail:
          "Thực hiện bấm biển số ngẫu nhiên trên hệ thống và nộp lệ phí đăng ký xe theo thông báo.",
      },
      {
        title: "Bước 4: Nhận biển số và giấy hẹn đăng ký",
        detail:
          "Nhận biển số ngay và nhận Giấy chứng nhận đăng ký xe sau khi hoàn tất in ấn.",
      },
    ],
    documents: [
      "Giấy khai đăng ký xe (hoặc mã hồ sơ điện tử).",
      "Chứng từ lệ phí trước bạ điện tử.",
      "Hóa đơn giá trị gia tăng / chứng từ mua bán xe.",
      "Phiếu kiểm tra chất lượng xuất xưởng xe.",
    ],
    notes: [
      "Cần xuất trình tài khoản VNeID mức 2 hoặc thẻ Căn cước khi đến đối chiếu.",
    ],
  },
  {
    slug: "kiem-tra-an-toan-phong-chay-chua-chay-co-so",
    code: "1.004210",
    domain: "PCCC",
    domainLabel: "Phòng cháy chữa cháy",
    title: "Khai báo, kiểm tra an toàn phòng cháy và chữa cháy đối với cơ sở nhỏ lẻ",
    duration: "05 ngày làm việc",
    fee: "Miễn phí",
    agency: "Công an xã Darkong",
    onlineUrl: "https://dichvucong.bocongan.gov.vn",
    summary:
      "Hướng dẫn hộ kinh doanh, cơ sở lưu trú, nhà ở kết hợp sản xuất kinh doanh lập hồ sơ theo dõi và kiểm tra an toàn PCCC.",
    steps: [
      {
        title: "Bước 1: Lập hồ sơ tự kiểm tra PCCC",
        detail:
          "Chủ cơ sở chuẩn bị sơ đồ thoát nạn, nội quy PCCC và danh mục trang bị bình chữa cháy.",
      },
      {
        title: "Bước 2: Gửi đề nghị hướng dẫn kiểm tra",
        detail:
          "Liên hệ trực tiếp hoặc nộp hồ sơ qua Cổng dịch vụ công Bộ Công an.",
      },
      {
        title: "Bước 3: Kiểm tra thực tế & lập biên bản",
        detail:
          "Cán bộ Công an xã phối hợp kiểm tra hệ thống điện, nguồn nhiệt và hướng dẫn khắc phục nếu còn tồn tại.",
      },
    ],
    documents: [
      "Bản cam kết bảo đảm an toàn PCCC.",
      "Sơ đồ mặt bằng, bố trí lối thoát nạn của cơ sở.",
    ],
    notes: [
      "Nên trang bị tối thiểu 01–02 bình chữa cháy bột/CO2 còn hạn sử dụng tại vị trí dễ thấy, dễ lấy.",
    ],
  },
  {
    slug: "cap-ho-chieu-pho-thong-truc-tuyen",
    code: "1.001780",
    domain: "XUAT_NHAP_CANH",
    domainLabel: "Xuất nhập cảnh",
    title: "Hướng dẫn nộp hồ sơ cấp hộ chiếu phổ thông trực tuyến (mức độ 4)",
    duration: "08 ngày làm việc",
    fee: "200.000đ (cấp mới) / 160.000đ (trực tuyến theo giai đoạn ưu đãi)",
    agency: "Phòng Quản lý xuất nhập cảnh - Công an tỉnh Quảng Trị (hỗ trợ hướng dẫn tại CAX)",
    onlineUrl: "https://dichvucong.bocongan.gov.vn",
    summary:
      "Công dân có VNeID mức 2 có thể tự nộp hồ sơ đề nghị cấp hộ chiếu phổ thông ngay tại nhà và nhận qua bưu điện.",
    steps: [
      {
        title: "Bước 1: Đăng nhập Cổng DVC Bộ Công an",
        detail: "Đăng nhập bằng tài khoản định danh điện tử VNeID.",
      },
      {
        title: "Bước 2: Điền tờ khai và tải ảnh chân dung 4x6",
        detail: "Ảnh nền trắng, mắt nhìn thẳng, không đeo kính, chụp trong vòng 06 tháng.",
      },
      {
        title: "Bước 3: Thanh toán lệ phí trực tuyến",
        detail: "Chuyển khoản theo mã thanh toán hiển thị trên hệ thống sau khi hồ sơ được tiếp nhận.",
      },
    ],
    documents: [
      "File ảnh chân dung 4x6cm nền trắng.",
      "Tài khoản VNeID mức 2.",
    ],
    notes: [
      "Người dân chưa thạo thao tác có thể đến trụ sở Công an xã Darkong để được hướng dẫn trực tiếp.",
    ],
  },
  {
    slug: "giao-nop-tiep-nhan-vu-khi-vat-lieu-no",
    code: "1.005912",
    domain: "VU_KHI",
    domainLabel: "Vũ khí, vật liệu nổ",
    title: "Tiếp nhận giao nộp vũ khí, vật liệu nổ, công cụ hỗ trợ và pháo",
    duration: "Tiếp nhận ngay khi công dân đến giao nộp",
    fee: "Miễn phí",
    agency: "Công an xã Darkong",
    onlineUrl: "https://dichvucong.gov.vn",
    summary:
      "Công dân tự giác giao nộp các loại vũ khí thô sơ, súng tự chế, vật liệu nổ sót lại hoặc công cụ hỗ trợ tại trụ sở Công an xã.",
    steps: [
      {
        title: "Bước 1: Thông báo trước nếu là vật liệu nổ nguy hiểm",
        detail:
          "Đối với bom, mìn, đầu đạn sót lại, tuyệt đối không tự di chuyển mà gọi ngay Hotline để lực lượng chuyên môn xử lý.",
      },
      {
        title: "Bước 2: Giao nộp và lập biên bản",
        detail:
          "Công an xã tiếp nhận, lập biên bản giao nhận và bảo mật thông tin người giao nộp.",
      },
    ],
    documents: ["Không yêu cầu giấy tờ phức tạp; chỉ cần phối hợp xác nhận biên bản tiếp nhận."],
    notes: ["Người tự giác giao nộp theo vận động sẽ không bị xử phạt hành chính."],
  },
  {
    slug: "cap-giay-cn-du-dieu-kien-antt",
    code: "1.005067",
    domain: "KD_DIEU_KIEN",
    domainLabel: "Đăng ký ngành nghề đầu tư KD có điều kiện",
    title: "Cấp Giấy chứng nhận đủ điều kiện về an ninh, trật tự đối với ngành nghề kinh doanh có điều kiện",
    duration: "05 ngày làm việc",
    fee: "300.000đ",
    agency: "Công an cấp xã / Công an tỉnh theo phân cấp",
    onlineUrl: "https://dichvucong.bocongan.gov.vn",
    summary:
      "Áp dụng đối với các ngành nghề như dịch vụ lưu trú, cầm đồ, karaoke, kinh doanh gas, khắc dấu...",
    steps: [
      {
        title: "Bước 1: Chuẩn bị hồ sơ pháp lý",
        detail: "Gồm văn bản đề nghị cấp Giấy chứng nhận, bản sao Giấy đăng ký kinh doanh và phiếu lý lịch tư pháp.",
      },
      {
        title: "Bước 2: Nộp hồ sơ trực tuyến",
        detail: "Gửi qua Cổng Dịch vụ công Bộ Công an và theo dõi tiến độ xử lý.",
      },
      {
        title: "Bước 3: Thẩm định thực tế & cấp giấy",
        detail: "Cơ quan Công an kiểm tra điều kiện an ninh trật tự, PCCC và trả kết quả.",
      },
    ],
    documents: [
      "Văn bản đề nghị cấp Giấy chứng nhận đủ điều kiện về ANTT (Mẫu số 03).",
      "Giấy chứng nhận đăng ký kinh doanh.",
      "Tài liệu chứng minh bảo đảm điều kiện về PCCC.",
    ],
    notes: ["Cơ sở phải thông báo hoạt động bằng văn bản trước khi chính thức mở cửa kinh doanh."],
  },
  {
    slug: "huong-dan-dang-ky-quan-ly-con-dau",
    code: "1.004988",
    domain: "CON_DAU",
    domainLabel: "Đăng ký quản lý con dấu",
    title: "Đăng ký mẫu con dấu mới, đổi lại mẫu con dấu cho cơ quan, tổ chức",
    duration: "03 ngày làm việc",
    fee: "Miễn phí",
    agency: "Phòng Cảnh sát QLHC về TTXH - Công an tỉnh Quảng Trị",
    onlineUrl: "https://dichvucong.bocongan.gov.vn",
    summary:
      "Thủ tục đăng ký mẫu dấu và cấp Giấy chứng nhận đăng ký mẫu con dấu cho cơ quan, tổ chức, đơn vị sự nghiệp.",
    steps: [
      {
        title: "Bước 1: Nộp hồ sơ trên Cổng DVC",
        detail: "Đại diện hợp pháp nộp văn bản đề nghị và quyết định thành lập tổ chức.",
      },
      {
        title: "Bước 2: Nhận thông báo khắc dấu và kiểm tra mẫu",
        detail: "Cơ quan Công an cấp Giấy chứng nhận đăng ký mẫu con dấu theo quy định.",
      },
    ],
    documents: [
      "Văn bản đề nghị đăng ký mẫu con dấu.",
      "Quyết định thành lập hoặc văn bản cho phép hoạt động của cơ quan có thẩm quyền.",
    ],
    notes: ["Khi thay đổi tên, mô hình tổ chức hoặc con dấu hỏng, cần thực hiện thu hồi và đăng ký lại."],
  },
  {
    slug: "nop-phat-vi-pham-giao-thong-truc-tuyen",
    code: "1.008234",
    domain: "NOP_PHAT_GT",
    domainLabel: "Nộp phạt vi phạm giao thông",
    title: "Nộp phạt vi phạm hành chính trong lĩnh vực giao thông đường bộ trực tuyến",
    duration: "Trong ngày (ngay sau khi có quyết định xử phạt)",
    fee: "Theo mức phạt trên Quyết định xử phạt",
    agency: "Kho bạc Nhà nước qua Cổng Dịch vụ công Quốc gia",
    onlineUrl: "https://dichvucong.gov.vn",
    summary:
      "Cho phép người vi phạm tra cứu quyết định xử phạt, nộp tiền phạt online và đăng ký nhận lại giấy tờ bị tạm giữ qua bưu điện.",
    steps: [
      {
        title: "Bước 1: Truy cập Cổng Dịch vụ công Quốc gia",
        detail: "Chọn mục Thanh toán trực tuyến -> Nộp phạt xử lý vi phạm hành chính.",
      },
      {
        title: "Bước 2: Tra cứu theo mã quyết định hoặc số biên bản",
        detail: "Kiểm tra thông tin lỗi vi phạm, số tiền nộp phạt và thông tin tài khoản kho bạc.",
      },
      {
        title: "Bước 3: Thanh toán và nhận biên lai điện tử",
        detail: "Hoàn tất thanh toán qua ngân hàng/ví điện tử và đăng ký chuyển trả giấy tờ tận nhà nếu có nhu cầu.",
      },
    ],
    documents: [
      "Số quyết định xử phạt hoặc số biên bản vi phạm hành chính.",
      "Số điện thoại đã cung cấp cho lực lượng CSGT khi lập biên bản.",
    ],
    notes: [
      "Cảnh giác tuyệt đối các cuộc gọi lạ yêu cầu chuyển khoản nộp phạt nguội vào tài khoản cá nhân.",
    ],
  },
];

export function getProcedureBySlug(slug: string): ProcedureItem | undefined {
  return PROCEDURES.find((p) => p.slug === slug);
}

export function getProcedureCountByDomain(domain: ProcedureDomainKey): number {
  if (domain === "ALL") return PROCEDURES.length;
  return PROCEDURES.filter((p) => p.domain === domain).length;
}
