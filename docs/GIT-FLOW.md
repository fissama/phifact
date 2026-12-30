# Gitflow và phiên bản

```text
feature/*, fix/*, art/*  ──PR, squash──►  develop  ──tự động──►  BẢN THỬ
                                             │
                              ban.sh phat-hanh minor
                                             ▼
                                      release/X.Y.Z  ──tự động──►  BẢN THỬ
                                             │ PR, merge commit
                                             ▼
hotfix/X.Y.Z  ──PR, merge commit──►        main  ──tự động──►  thẻ vX.Y.Z, trang Releases (chưa lên live)
                                             │
                                             └── bấm `rollout` ──►  LIVE
```

- `main`: đúng những gì đã phát hành. `develop`: bản tiếp theo.
- Chỉ nút `rollout` mới đổi live.
- Mỗi image có mã theo nội dung. Nhánh release và `main` sau khi gộp có cùng nội dung nên dùng chung image: cái lên live đúng là cái đã thử.

## Thêm tính năng

```bash
tools/ops/ban.sh tinh-nang nhac-nen     # tạo ../phifact-wt/feature/nhac-nen từ develop
```
Làm việc trong thư mục đó, commit, push, mở PR vào `develop`. Tiêu đề PR dạng `feat(battle): …`, vì CHANGELOG lấy từ đó. Gộp kiểu **squash**.

## Phát hành

1. `tools/ops/ban.sh phat-hanh minor`. Lần đầu ghi rõ số: `phat-hanh 0.1.0`. Lệnh tăng số, viết CHANGELOG, đẩy nhánh và mở PR vào `main`.
2. Chơi thử trên bản thử. Có lỗi thì commit thêm vào nhánh release.
3. Gộp PR bằng **merge commit**, đừng squash. Workflow `release` gắn thẻ `vX.Y.Z`.
4. GitHub → Actions → `rollout` → nhập `vX.Y.Z`.
5. `tools/ops/ban.sh ve-develop`, gộp PR đó bằng merge commit.

| Số | Khi nào tăng |
|---|---|
| patch `0.1.1` | Sửa lỗi, chỉnh số cân bằng |
| minor `0.2.0` | Nhân vật, chương, cơ chế mới |
| major `1.0.0` | Mở chính thức, hoặc đổi lớn làm bản lưu cũ phải chuyển đổi |

## Sửa gấp

```bash
tools/ops/ban.sh va-gap      # nhánh hotfix từ main, đã tăng patch
```
Sửa, thêm một dòng vào CHANGELOG, push, mở PR vào `main`. Rồi làm bước 3 đến 5 ở trên.

## Lùi bản

`rollout` với số bản cũ. Web lùi ngay, **bản lưu của người chơi thì không**: nếu bản mới đã tăng `VER` trong `game/save.js`, bản cũ sẽ từ chối đọc bản lưu mới. Khi đó hãy vá tiến bằng hotfix.

## Bảo trì

```bash
tools/ops/bao-tri.sh live soon   "Bảo trì lúc 22:00, khoảng 15 phút."
tools/ops/bao-tri.sh live closed "Đang cập nhật chương 6. Quay lại lúc 22:15."
tools/ops/bao-tri.sh live open
```
Màn bảo trì là lời nhắn phía trình duyệt. Nó không khóa Supabase, nên khi đổi database vẫn phải bảo đảm schema mới chạy được với bản game cũ. Đổi web bình thường không cần bảo trì: người đang chơi thấy dòng "Đã có bản cập nhật mới" kèm nút Tải lại.
