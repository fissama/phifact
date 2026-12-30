# Dựng CI/CD lên homelab

GitHub Actions → Harbor → `phifact-infra` → ArgoCD → Traefik → Cloudflare Tunnel, cùng khuôn với phimond.
Chưa làm các bước dưới thì CI vẫn kiểm tra mọi PR, chỉ là không đóng gói và không triển khai.

| | Live | Bản thử |
|---|---|---|
| Host | `phifact.philand.io.vn` | `thu-phifact.philand.io.vn` |
| Namespace | `phifact` | `phifact-staging` |
| Tài khoản | Supabase hiện có | Chơi không tài khoản, đến khi có dự án Supabase riêng |

Hai host khác nhau nên bản lưu trong trình duyệt không lẫn vào nhau. **Đừng trỏ bản thử vào Supabase của live.**

## Làm một lần

1. **Harbor.** Tạo project `phifact` và robot `phifact-ci` (push, pull). Để project public thì cụm không cần `harbor-pull`. Để private thì niêm phong `harbor-pull` cho **cả hai** namespace như phimond và commit vào `phifact-infra`.
2. **GitHub.** Trên máy bạn: `tools/ops/dung-lan-dau.sh`. Script tạo repo `phifact-infra` từ `deploy/infra/`, deploy key, 5 secret, và biến `HOMELAB=true`. Sau bước này `phifact-infra` là bản chuẩn, `deploy/infra/` chỉ còn là mẫu ban đầu.
3. **ArgoCD.**
   ```bash
   for a in phifact phifact-staging; do
     ssh philand-01 'sudo k3s kubectl apply -f -' < deploy/infra/deploy/argocd/$a.yaml
   done
   ```
   Pod sẽ báo không tải được image cho đến lần triển khai đầu, là bình thường.
4. **Cloudflare.** Thêm hai hostname vào tunnel `philand-01`, trỏ vào Traefik như `play.philand.io.vn`: public hostname trên dashboard, `cloudflared tunnel route dns philand-01 <host>`, và file mirror trong `philandz`. Khóa `thu-phifact` bằng Access **trước** khi trỏ tên miền.
5. **Supabase.** Authentication → URL Configuration: Site URL và Redirect URLs là `https://phifact.philand.io.vn/`. Gói miễn phí ngủ sau 1 tuần không hoạt động và không có sao lưu; mời người ngoài thì cần SMTP riêng.
6. **Khóa nhánh.** GitHub → Settings → Rules: `main` và `develop` bắt buộc PR, bắt buộc check `test`, `e2e`, `image`, `quy-uoc`, cấm force push. Cho phép cả squash và merge commit.
7. **Chạy lần đầu.** Actions → `staging` → Re-run để có bản thử. Sau đó phát hành `0.1.0` theo [GIT-FLOW.md](GIT-FLOW.md).

## Cấu hình

Image không chứa cấu hình. `SUPABASE_URL` và `SUPABASE_KEY` nằm trong `phifact-infra`, container sinh `/config.js` lúc khởi động. Thiếu giá trị hoặc dán nhầm secret key thì container từ chối chạy.

## Kiểm tra sau khi lên bản

```bash
curl -s https://phifact.philand.io.vn/version.json    # {"build":"…","version":"0.1.0"}
curl -s https://phifact.philand.io.vn/config.js       # đúng Supabase của live
```
