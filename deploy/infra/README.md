# phifact-infra

ArgoCD theo dõi nhánh `main` của repo này: **đẩy vào `main` là đổi trên cụm ngay.** Tag image do workflow `rollout` của repo
[`phifact`](https://github.com/fissama/phifact) sửa, đừng sửa tay.

| Thư mục | Là gì |
|---|---|
| `deploy/phifact` | Live, `phifact.philand.io.vn` |
| `deploy/phifact-staging` | Bản thử, `thu-phifact.philand.io.vn` |
| `deploy/argocd` | Khai báo Application, áp dụng tay một lần |

ConfigMap `phifact-status` (mở/đóng cửa bảo trì) cố ý không nằm ở đây.
