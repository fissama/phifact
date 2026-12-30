# Phifact (Hồn cổ vật)

Game web tiếng Việt, xếp đội tự động đánh. Cổ vật Việt Nam hóa thành chiến binh. Thiết kế game: [PHIFACT-OVERVIEW.md](PHIFACT-OVERVIEW.md).

```bash
npm install
npm run thu        # chạy mã nguồn với máy chủ tài khoản giả, http://localhost:8787
npm run xem        # đóng gói rồi chạy đúng bản sẽ phát hành
npm test           # luật chơi, bản lưu, đồng bộ
npm run test:e2e:dist   # chơi thử bằng trình duyệt (cần: npx playwright install chromium)
```

| Tài liệu | Nội dung |
|---|---|
| [docs/GIT-FLOW.md](docs/GIT-FLOW.md) | Nhánh, phát hành, sửa gấp, lùi bản, bảo trì |
| [docs/DEPLOY.md](docs/DEPLOY.md) | Dựng CI/CD và homelab lần đầu |
| [docs/DO-HOA.md](docs/DO-HOA.md) | Vì sao three.js mà vẫn 2D, quy tắc hiệu năng, cách thêm tranh |
| [supabase/HUONG-DAN.md](supabase/HUONG-DAN.md) | Máy chủ tài khoản |
