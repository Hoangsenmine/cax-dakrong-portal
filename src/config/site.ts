/**
 * ============================================================================
 * CẤU HÌNH THÔNG TIN ĐƠN VỊ - CÔNG AN XÃ ĐAKRÔNG (DARKONG)
 * ----------------------------------------------------------------------------
 * Sau khi triển khai, bạn có thể sửa trực tiếp các thông tin này trong trang
 * quản trị (/admin -> Cấu hình đơn vị) mà không cần sửa code.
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

  /**
   * ------------------------------------------------------------------------
   * THÔNG TIN LIÊN HỆ THỰC TẾ (Có thể cập nhật tại /admin -> Cấu hình đơn vị)
   * ------------------------------------------------------------------------
   */
  hotline: "Đang cập nhật",
  hotlineLabel: "Trực ban 24/7 (Cập nhật tại /admin)",
  hotlineTel: "113",
  email: "caxdakrong.qt@gmail.com",
  emailPlaceholderNote: "Có thể cập nhật email chính thức tại /admin",

  /** Địa chỉ trụ sở xác minh tại xã Đakrông, tỉnh Quảng Trị */
  addresses: [
    {
      label: "Cơ sở 1 (Trụ sở chính)",
      detail: "Km52, Quốc lộ 9, thôn Vùng Kho, xã Đakrông, tỉnh Quảng Trị",
      mapUrl: "https://maps.google.com/?q=Km52+QL9+Vung+Kho+Dakrong+Quang+Tri",
    },
    {
      label: "Cơ sở 2 (Bộ phận tiếp nhận TTHC)",
      detail: "Khu vực thôn Klu, xã Đakrông, tỉnh Quảng Trị",
      mapUrl: "https://maps.google.com/?q=Thon+Klu+Dakrong+Quang+Tri",
    },
  ],

  /** Kênh kết nối mạng xã hội */
  facebookUrl: "https://www.facebook.com/search/top?q=C%C3%B4ng%20an%20x%C3%A3%20%C4%90akr%C3%B4ng",
  facebookLabel: "Fanpage Công an xã Đakrông",
  zaloUrl: "https://zalo.me",
  zaloLabel: "Nhóm Zalo ANTT xã Đakrông",

  /** Cổng dịch vụ công cấp trên */
  dvcQuocGiaUrl: "https://dichvucong.gov.vn",
  dvcBoCongAnUrl: "https://dichvucong.bocongan.gov.vn",

  /** Đường dẫn logo & họa tiết */
  logoPath: "/images/emblem.svg",
  dongsonPatternPath: "/images/dongson-pattern.svg",
} as const;
