#!/usr/bin/env bash
# Dựng một lần, chạy trên máy bạn: tạo repo phifact-infra, deploy key và secret cho GitHub Actions.
# Cần: gh đã đăng nhập (gh auth login), ssh-keygen, và robot Harbor đã tạo (docs/DEPLOY.md bước 1).
# Chạy lại được: bước nào có rồi thì bỏ qua hoặc ghi đè cho khớp.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"; R=fissama/phifact; I=fissama/phifact-infra
command -v gh >/dev/null || { echo "Thiếu gh: brew install gh && gh auth login"; exit 1; }
gh auth status >/dev/null
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT

echo "1/4 Repo $I"
if ! gh repo view "$I" >/dev/null 2>&1; then
  gh repo create "$I" --public --description "GitOps cho phifact"
  cp -R deploy/infra/. "$tmp/infra"; git -C "$tmp/infra" init -q -b main; git -C "$tmp/infra" add -A
  git -C "$tmp/infra" -c user.name="$(git config user.name)" -c user.email="$(git config user.email)" commit -qm "chore: import phifact manifests"
  git -C "$tmp/infra" push -q "https://github.com/$I.git" main
else echo "  đã có, giữ nguyên"; fi

echo "2/4 Deploy key chỉ ghi được vào $I"
ssh-keygen -q -t ed25519 -N '' -C phifact-ci -f "$tmp/key"
for id in $(gh repo deploy-key list -R "$I" --json id,title -q '.[]|select(.title=="phifact-ci").id'); do gh repo deploy-key delete "$id" -R "$I"; done
gh repo deploy-key add "$tmp/key.pub" -R "$I" --title phifact-ci --allow-write
gh secret set INFRA_DEPLOY_KEY -R "$R" < "$tmp/key"
gh api meta -q '.ssh_keys[]|"github.com "+.' | gh secret set INFRA_KNOWN_HOSTS -R "$R"

echo "3/4 Harbor"
read -rp "  Host [harbor.philand.io.vn]: " h; read -rp "  Tên robot [robot\$phifact+phifact-ci]: " u; read -rsp "  Mật khẩu robot: " p; echo
[ -n "$p" ] || { echo "Chưa nhập mật khẩu robot"; exit 1; }
printf %s "${h:-harbor.philand.io.vn}" | gh secret set HARBOR_HOST -R "$R"
printf %s "${u:-robot\$phifact+phifact-ci}" | gh secret set HARBOR_USER -R "$R"
printf %s "$p" | gh secret set HARBOR_PASS -R "$R"

echo "4/4 Bật triển khai"
gh variable set HOMELAB -R "$R" --body true
echo "Xong. Còn lại: ArgoCD, Cloudflare và khóa nhánh, xem docs/DEPLOY.md từ bước 3."
