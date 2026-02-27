/*
 ╔══════════════════════════════════════════════════════════════╗
 ║  FILE NÀY CHỨA DỮ LIỆU PORTFOLIO CỦA BẠN                  ║
 ║                                                              ║
 ║  HƯỚNG DẪN:                                                  ║
 ║  1. Upload ảnh/video lên Google Drive                        ║
 ║  2. Click chuột phải > Chia sẻ > "Bất kỳ ai có link"       ║
 ║  3. Copy link và dán vào bên dưới                            ║
 ║                                                              ║
 ║  - thumbnail: link ảnh đại diện cho dự án                    ║
 ║  - video:     link video của dự án                           ║
 ║  - title:     tên dự án                                      ║
 ║  - tag:       loại dự án (hiển thị bên trên tên)             ║
 ║  - desc:      mô tả ngắn                                    ║
 ║  - category:  phân loại (commercial / social / film)         ║
 ║  - large:     true nếu muốn hiển thị lớn hơn                ║
 ╚══════════════════════════════════════════════════════════════╝
*/

const PORTFOLIO_ITEMS = [

    // ── DỰ ÁN 1 ──────────────────────────────────────
    {
        thumbnail: "",   // ← DÁN LINK ẢNH GOOGLE DRIVE VÀO ĐÂY
        video: "",   // ← DÁN LINK VIDEO GOOGLE DRIVE VÀO ĐÂY
        title: "TVC Thương Hiệu X",
        tag: "Quảng cáo",
        desc: "30s commercial · 4K",
        category: "commercial",
        large: false,
    },

    // ── DỰ ÁN 2 ──────────────────────────────────────
    {
        thumbnail: "",   // ← DÁN LINK ẢNH VÀO ĐÂY
        video: "",   // ← DÁN LINK VIDEO VÀO ĐÂY
        title: "Viral TikTok Series",
        tag: "Social Media",
        desc: "10M+ views · Trending",
        category: "social",
        large: true,
    },

    // ── DỰ ÁN 3 ──────────────────────────────────────
    {
        thumbnail: "",   // ← DÁN LINK ẢNH VÀO ĐÂY
        video: "",   // ← DÁN LINK VIDEO VÀO ĐÂY
        title: "Short Film Award",
        tag: "Phim ngắn",
        desc: "Festival selected · 2024",
        category: "film",
        large: false,
    },

    // ── DỰ ÁN 4 ──────────────────────────────────────
    {
        thumbnail: "",   // ← DÁN LINK ẢNH VÀO ĐÂY
        video: "https://drive.google.com/file/d/1MdHZtRpFSw7_mIEvDo6LP9hIfAeJpZpZ/view?usp=drive_link",
        title: "Product Launch Video",
        tag: "Motion Graphics",
        desc: "Motion Design · 3D effects",
        category: "commercial",
        large: false,
    },

    // ── DỰ ÁN 5 ──────────────────────────────────────
    {
        thumbnail: "",   // ← DÁN LINK ẢNH VÀO ĐÂY
        video: "",   // ← DÁN LINK VIDEO VÀO ĐÂY
        title: "YouTube Channel Editing",
        tag: "YouTube",
        desc: "100K+ subscribers",
        category: "social",
        large: false,
    },

    // ── DỰ ÁN 6 ──────────────────────────────────────
    {
        thumbnail: "",   // ← DÁN LINK ẢNH VÀO ĐÂY
        video: "",   // ← DÁN LINK VIDEO VÀO ĐÂY
        title: "Cinematic Wedding Film",
        tag: "Color Grading",
        desc: "Luxury production",
        category: "film",
        large: false,
    },

    /*
      THÊM DỰ ÁN MỚI? Copy mẫu bên dưới và dán phía trên dòng này:
  
      {
        thumbnail: "",
        video:     "",
        title:     "Tên dự án",
        tag:       "Loại",
        desc:      "Mô tả ngắn",
        category:  "commercial",   // commercial / social / film
        large:     false,
      },
    */

];
