export const SITE = {
  name: "CÔNG TY TNHH TM CÔNG NGHỆ SONG LINH",
  shortName: "SLTECH",
  tagline: "Giải pháp tối ưu – Chất lượng vượt trội",
  phone: "0968.811.911",
  phoneRaw: "0968811911",
  email: "songlinh@sltech.vn",
  address: "19 Linh Đông, Khu phố 7, P. Hiệp Bình, TP.HCM",
  workingHours: "08:00 - 17:00",
  taxId: "0313573739",
  portfolioUrl:
    "https://drive.google.com/file/d/1gY6VKUJDvS5NJT4mzvWCJDbOvZ3sUAEE/view",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7838.984098498011!2d106.727975!3d10.841553!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317152b4b2936f47%3A0x364e9e91a8e9e50d!2zQ8O0bmcgVHkgVE5ISCBU4bqhaSBDw7RuZyBOZ2jhu4cgU29uZyBMaW5o!5e0!3m2!1svi!2sus!4v1741182137095!5m2!1svi!2sus",
} as const;

export const NAV_LINKS = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/gioi-thieu" },
  { label: "Giải pháp", href: "/giai-phap" },
  { label: "Sản phẩm", href: "/san-pham" },
  { label: "Dự án tiêu biểu", href: "/du-an" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Thư viện hình ảnh", href: "/thu-vien" },
  { label: "Liên hệ", href: "/lien-he" },
] as const;

export const SOLUTIONS_DATA = [
  {
    slug: "he-thong-cctv-camera-quan-sat",
    title: "Hệ thống CCTV Camera quan sát",
    icon: "Camera",
  },
  {
    slug: "he-thong-bao-chay-chua-chay",
    title: "Hệ thống Báo cháy – Chữa cháy",
    icon: "Flame",
  },
  {
    slug: "he-thong-am-thanh-thong-bao",
    title: "Hệ thống Âm thanh thông báo",
    icon: "Volume2",
  },
  {
    slug: "he-thong-mang-lan-wan",
    title: "Hệ thống Mạng LAN/WAN",
    icon: "Network",
  },
  {
    slug: "he-thong-dien-nhe",
    title: "Hệ thống Điện nhẹ",
    icon: "Zap",
  },
  {
    slug: "tong-dai-dien-thoai",
    title: "Tổng đài Điện thoại",
    icon: "Phone",
  },
  {
    slug: "he-thong-kiem-soat-ra-vao",
    title: "Hệ thống Kiểm soát ra vào",
    icon: "ShieldCheck",
  },
  {
    slug: "he-thong-bao-trom",
    title: "Hệ thống Báo trộm",
    icon: "Bell",
  },
  {
    slug: "server-luu-tru",
    title: "Server – Lưu trữ",
    icon: "Server",
  },
  {
    slug: "he-thong-quan-ly-toa-nha-bms",
    title: "Hệ thống quản lý tòa nhà (BMS)",
    icon: "Building2",
  },
  {
    slug: "tu-van-thiet-ke-du-an",
    title: "Tư vấn – Thiết kế dự án",
    icon: "FileCheck",
  },
] as const;

export const COMPANY_ACTIVITIES = [
  "Tư vấn giải pháp, thiết kế hệ thống Công nghệ thông tin",
  "Lắp đặt thi công các Hệ thống M&E và Cơ điện",
  "Phân phối thiết bị, vật tư bảo trì – bảo dưỡng hệ thống",
] as const;

export const PARTNERS = [
  "Hikvision",
  "Dahua",
  "Hanwha Techwin",
  "Honeywell",
  "Bosch",
  "TOA",
  "Axis",
  "ZKTeco",
] as const;
