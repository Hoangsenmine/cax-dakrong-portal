/**
 * ============================================================================
 * CẤU HÌNH THÔNG TIN ĐƠN VỊ - CÔNG AN XÃ ĐAKRÔNG, TỈNH QUẢNG TRỊ
 * ----------------------------------------------------------------------------
 * Dữ liệu được xác minh từ Fanpage chính thức:
 * https://www.facebook.com/caxdakrong.quangtri
 * Sau khi triển khai, bạn có thể sửa trực tiếp tại /admin -> Cấu hình đơn vị.
 * ============================================================================
 */

export const SITE_CONFIG = {
  /** Tên đơn vị hiển thị ở Header, Footer và tiêu đề trang */
  unitName: "CÔNG AN XÃ ĐAKRÔNG",
  unitShortName: "Công an xã Đakrông",
  /** Đơn vị cấp trên */
  provinceName: "Công an tỉnh Quảng Trị",
  /** Tiêu đề trình duyệt */
  siteTitle: "Cổng Thông Tin - CÔNG AN XÃ ĐAKRÔNG",
  /** Mô tả SEO */
  siteDescription:
    "Cổng Thông Tin Điện Tử Công an xã Đakrông, Công an tỉnh Quảng Trị - Cung cấp tin tức ANTT, hướng dẫn thủ tục hành chính, văn bản pháp luật, hộp thư ANTT trực tuyến và dịch vụ công.",
  /** Dòng khẩu hiệu phía trên Footer */
  slogan:
    "Cung cấp thông tin chính xác, kịp thời về tình hình ANTT, chính trị, xã hội trên địa bàn và cả nước.",
  /** Năm bản quyền */
  copyrightYear: 2026,

  /** THÔNG TIN LIÊN HỆ CHÍNH THỨC */
  hotline: "0233 3755 777",
  hotlineLabel: "0233 3755 777 (Trực ban 24/7)",
  hotlineTel: "02333755777",
  email: "conganxadakrong.caqt@gmail.com",
  emailPlaceholderNote: "Email chính thức từ Fanpage Công an xã Đakrông",

  /** Địa chỉ trụ sở */
  addresses: [
    {
      label: "Cơ sở 1 (Trụ sở chính)",
      detail: "Km52+100, Quốc lộ 9, xã Đakrông, tỉnh Quảng Trị",
      mapUrl: "https://maps.google.com/?q=Km52+QL9+Vung+Kho+Dakrong+Quang+Tri",
    },
    {
      label: "Cơ sở 2 (Bộ phận tiếp nhận TTHC)",
      detail: "Khu vực thôn Klu, xã Đakrông, tỉnh Quảng Trị",
      mapUrl: "https://maps.google.com/?q=Thon+Klu+Dakrong+Quang+Tri",
    },
  ],

  /** Kênh kết nối mạng xã hội */
  facebookUrl: "https://www.facebook.com/caxdakrong.quangtri",
  facebookLabel: "Fanpage Công an xã Đakrông, tỉnh Quảng Trị",
  zaloUrl: "https://zalo.me",
  zaloLabel: "Nhóm Zalo ANTT xã Đakrông",

  /** Cổng dịch vụ công cấp trên */
  dvcQuocGiaUrl: "https://dichvucong.gov.vn",
  dvcBoCongAnUrl: "https://dichvucong.bocongan.gov.vn",

  /** Đường dẫn logo & họa tiết (Công an hiệu chính thức nền trong suốt) */
  logoPath: "/images/real/logo-cand.png",
  dongsonPatternPath: "/images/dongson-pattern.svg",
} as const;
