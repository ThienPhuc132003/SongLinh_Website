---
phase: requirements
title: "Website Refactor - SongLinh (SLTECH) Corporate Website"
description: "Full refactor of sltech.vn from legacy WordPress to modern React SPA with Cloudflare backend"
feature: website-refactor
status: draft
created: 2026-02-22
---

# Requirements & Problem Understanding — Website Refactor

## Problem Statement

**What problem are we solving?**

- Website hiện tại (https://sltech.vn) được xây dựng trên nền WordPress cũ, performance kém, có nhiều lỗi JS runtime (TypeError, ReferenceError trên console), lazy-loading không hoạt động tốt, và giao diện lỗi thời.
- Website thiếu khả năng responsive tối ưu, SEO chưa chuẩn, và trải nghiệm người dùng chưa hiện đại.
- **CÔNG TY TNHH TM CÔNG NGHỆ SONG LINH (SLTECH)** cần website chuyên nghiệp để trình bày giải pháp công nghệ ELV (Extra Low Voltage), sản phẩm, dự án triển khai cho khách hàng B2B (ngân hàng, tòa nhà, trường học, bệnh viện...).
- Không có source code hiện tại — cần build hoàn toàn từ đầu dựa trên nội dung và cấu trúc đã crawl.

**Ai bị ảnh hưởng?**

- Khách hàng tiềm năng (B2B): ban quản lý tòa nhà, CTO, giám đốc IT doanh nghiệp
- Đội ngũ kinh doanh SLTECH: cần công cụ giới thiệu giải pháp chuyên nghiệp
- Đối tác (Legrand, Axis, Hanwha Techwin, Hikvision...) nhìn vào năng lực đối tác

**Hiện trạng (workaround):**

- Website WordPress cũ vẫn online nhưng gặp nhiều lỗi JS, trang Tin Tức trống ("Nothing Found"), lazy loading hỏng.
- Hồ sơ năng lực đang link tới Google Drive PDF.

## Goals & Objectives

**Primary Goals:**

1. Xây dựng website mới từ đầu bằng React, UI/UX hiện đại, responsive, fast-loading
2. Giữ nguyên thông tin cốt lõi: giới thiệu công ty, giải pháp, sản phẩm, dự án, liên hệ
3. **Deploy trên Vercel** để tối ưu performance, CI/CD tự động từ GitHub, và preview deployments
4. SEO tối ưu, hỗ trợ tiếng Việt

> **Lưu ý:** Backend API (nếu cần) có thể dùng Vercel Serverless Functions hoặc Cloudflare Workers + D1/R2 tùy giai đoạn. Phase 1-4 ưu tiên static data trong code (constants/JSON). Backend API sẽ triển khai ở Phase 5+.

**Secondary Goals:**

5. Admin CMS đơn giản để cập nhật nội dung (tin tức, dự án mới, sản phẩm)
6. Tích hợp form liên hệ gửi email thông báo
7. Hỗ trợ dark mode / theme switcher
8. Analytics integration (Google Analytics / Cloudflare Web Analytics)

**Non-goals (out of scope):**

- E-commerce / đặt hàng online (chỉ hiển thị catalog)
- User account / login cho khách hàng
- Multi-language (chỉ tiếng Việt ở phase 1)
- Mobile app

## Thông Tin Công Ty (Crawled Data)

### Thông tin pháp nhân

- **Tên:** CÔNG TY TNHH THƯƠNG MẠI CÔNG NGHỆ SONG LINH (SLTECH)
- **Địa chỉ GPKD:** 19 Linh Đông, Khu phố 7, Phường Hiệp Bình, TP.HCM
- **ĐT:** 028.36253993 | **Hotline:** 0968.811.911
- **MST:** 0313573739
- **TK1:** 0531002510889 — Vietcombank CN Đông Sài Gòn
- **TK2:** 214181519 — ACB PGD Tam Hà
- **Email:** songlinh@sltech.vn
- **Website:** https://sltech.vn
- **Giá trị cốt lõi:** "Giải pháp tối ưu – Chất lượng vượt trội"
- **Giờ làm việc:** 08:00 - 17:00

### Lĩnh vực hoạt động

- Tư vấn giải pháp, hoạch định dự toán các hệ thống ELVs
- Cung cấp giải pháp, thiết bị, triển khai thi công lắp đặt, cấu hình hệ thống
- Đào tạo, hướng dẫn sử dụng và vận hành hệ thống
- Bảo trì, cải tiến hệ thống

### Đối tác & Hãng

- Legrand (cáp, UPS)
- Axis Communications (camera)
- Hanwha Techwin (camera)
- Hikvision
- GJ (Geovision)
- Milestone
- Ever (UPS)

## Site Map (Crawled Structure)

### Navigation chính

1. **Trang Chủ** (`/`)
2. **Giới Thiệu** (`/gioi-thieu`)
3. **Giải Pháp** (`/giai-phap`) — dropdown 11 mục:
   - Hệ thống giám sát an ninh AI (CCTV)
   - Hệ thống kiểm soát ra vào (Access Control)
   - Hệ thống nhận diện khuôn mặt
   - Hệ thống bãi xe thông minh (Car Parking)
   - Hệ thống phần mềm quản lý trung tâm
   - Hệ thống chỉ dẫn bãi đậu xe
   - Hệ thống phân làn tự động
   - Hệ thống màn hình ghép
   - Hệ thống video intercom
   - Hệ thống lưu điện
   - Giải pháp hạ tầng mạng Data Center
4. **Sản Phẩm** (`/san-pham`) — dropdown 7 danh mục:
   - Cáp Legrand và phụ kiện
   - Tủ rack SJ và phụ kiện
   - UPS Legrand và phụ kiện
   - Camera Axis và phụ kiện
   - Camera Hanwha Techwin và phụ kiện
   - Barrier, cổng an ninh và phụ kiện
   - Đầu đọc thẻ và phụ kiện
5. **Dự án triển khai** (`/du-an`)
6. **Tin Tức** (`/tin-tuc`)
7. **Thư viện** (`/thu-vien`)
8. **Liên hệ** (`/lien-he`)

### Các phần trên trang chủ

1. Hero slider (3 slides)
2. Giải pháp nổi bật (6 cards: Cabling, Face Recognition, Access Control, Video Conference, CCTV, Car Parking)
3. Dự án nổi bật (6 projects carousel)
4. Đối tác & Khách hàng (logo carousel)

### Floating action bar (footer)

- Liên hệ
- Gọi hotline
- Hồ sơ năng lực (Google Drive PDF)
- Scroll to top

## Dự Án Tiêu Biểu (Crawled)

1. Trung tâm dữ liệu ngân hàng HDBank — Khu CNC Thủ Đức, TPHCM
2. Ngân hàng An Bình Bank
3. Cao Ốc Số 5 Lê Quý Đôn, TPHCM
4. Tòa Nhà Viettel Complex Building
5. Văn Phòng Trung Ương Đảng
6. Trường Liên Cấp Quốc Tế Edison Schools — Ecopark, Hưng Yên
7. Tòa Nhà Opal Tower — Saigon Pearl, TPHCM
8. Khách Sạn Marie Curie, TPHCM
9. Khách Sạn Bay, TPHCM
10. Cao Ốc Doji Tower
11. Tòa Nhà Nassim Thảo Điền — Sơn Kim Land
12. Nhà Máy AJ Total Việt Nam
    _(2 trang, ~20+ dự án)_

## Thư Viện Hình Ảnh

1. Hình ảnh triển khai dự án
2. Hoạt động thể thao
3. Các hãng trao chứng chỉ
4. Hình ảnh hãng thăm VP / Training đào tạo
5. Hình Ảnh Thi Công

## Hình ảnh chính đã crawl

- **Logo:** `https://sltech.vn/wp-content/uploads/2021/03/logo-4.jpg`
- **Section BG:** `https://sltech.vn/wp-content/uploads/2021/07/cb34c8b9b765433b1a74.jpg`
- **Dự án:** HDBank, An Bình Bank, Số 5 LQĐ, Viettel, VP TW Đảng, Edison School
- **Logo đối tác:** Legrand, Axis, GJ (Geovision), Hanwha, Hikvision, Ever, Milestone

## User Stories & Use Cases

### Khách hàng tiềm năng (B2B)

- **US-01:** Là giám đốc IT doanh nghiệp, tôi muốn xem tổng quan giải pháp an ninh AI để đánh giá năng lực SLTECH.
- **US-02:** Là ban quản lý tòa nhà, tôi muốn xem dự án đã triển khai tương tự để có cơ sở tham khảo.
- **US-03:** Là kỹ sư procurement, tôi muốn xem catalog sản phẩm (Camera, Cáp, UPS...) để lập dự toán.
- **US-04:** Là khách hàng quan tâm, tôi muốn gửi form liên hệ hoặc gọi hotline nhanh chóng.
- **US-05:** Là khách hàng, tôi muốn xem hồ sơ năng lực công ty (PDF download).

### Đội ngũ SLTECH (Admin)

- **US-06:** Là admin, tôi muốn cập nhật thông tin giải pháp/sản phẩm mới mà không cần developer.
- **US-07:** Là admin, tôi muốn thêm dự án mới kèm hình ảnh vào portfolio.
- **US-08:** Là admin, tôi muốn đăng tin tức/bài viết mới.

## Success Criteria

1. **Performance:** Lighthouse score ≥ 90 trên cả Mobile và Desktop (Performance, Accessibility, Best Practices, SEO)
2. **Load time:** First Contentful Paint ≤ 1.5s, LCP ≤ 2.5s
3. **Responsive:** Hoạt động tốt trên mobile (320px) đến desktop (2560px)
4. **SEO:** Meta tags, Open Graph, structured data, sitemap.xml, robots.txt
5. **Zero JS errors** trên console (khắc phục hoàn toàn vấn đề hiện tại)
6. **Form liên hệ** hoạt động và gửi notification
7. **Content parity:** Tất cả nội dung từ website cũ được migrate đầy đủ

## Constraints & Assumptions

**Technical Constraints:**

- **Deploy trên Vercel** (Frontend hosting, automatic GitHub integration, preview deploys)
- Backend API: Vercel Serverless Functions hoặc Cloudflare Workers (D1, R2, KV) — quyết định ở Phase 5
- Không có database CMS phức tạp — ưu tiên headless/markdown-based hoặc Cloudflare D1
- Phải support IE11 không bắt buộc, nhưng cần Chrome, Firefox, Safari, Edge latest
- Cần tạo `vercel.json` để cấu hình SPA rewrites, headers, và build settings

**Business Constraints:**

- Budget thấp → dùng Vercel Hobby/Pro tier (free tier đủ cho MVP) + Cloudflare Free tier cho backend API nếu cần
- Timeline: MVP 2-3 tuần
- Content 100% tiếng Việt (phase 1)

**Assumptions:**

- Hình ảnh hiện tại trên WordPress CDN có thể download và re-upload lên R2
- Nội dung giải pháp sẽ được giữ nguyên hoặc cập nhật nhẹ
- Không cần tính năng bình luận hoặc social login

## Questions & Open Items

1. ❓ Có cần multisite (thêm domain khác) hay chỉ sltech.vn?
2. ❓ Admin CMS: dùng headless CMS (Strapi/Sanity) hay đơn giản markdown + GitHub-based?
3. ❓ Hồ sơ năng lực PDF: giữ trên Google Drive hay chuyển sang R2?
4. ❓ Google Maps embed ở footer có cần giữ không?
5. ❓ Có cần tính năng search sản phẩm/giải pháp?
6. ❓ Các hình ảnh trên WordPress có bản gốc chất lượng cao hơn không?
7. ❓ Trang "Tin Tức" hiện tại trống — có nội dung tin tức cần import không?
