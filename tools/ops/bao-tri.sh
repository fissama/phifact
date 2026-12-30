#!/usr/bin/env bash
# Đóng, báo trước hoặc mở cửa game. Người đang chơi thấy trong vòng khoảng 5 phút, người mới vào thấy sau khoảng 1 phút.
#   bao-tri.sh live|staging closed|soon|open ["lời nhắn"]
# Mặc định chạy kubectl qua ssh philand-01. Đổi bằng biến KUBECTL, ví dụ KUBECTL="kubectl".
set -euo pipefail
case "${1:-}" in live) ns=phifact ;; staging) ns=phifact-staging ;; *) sed -n '2,4p' "$0"; exit 1 ;; esac
case "${2:-}" in closed|soon|open) ;; *) sed -n '2,4p' "$0"; exit 1 ;; esac
KUBECTL="${KUBECTL:-ssh philand-01 sudo k3s kubectl}"
json="$(node -p 'JSON.stringify({state:process.argv[1],...(process.argv[2]?{msg:process.argv[2]}:{})})' "$2" "${3:-}")"
manifest="$(NS=$ns J="$json" node -p 'JSON.stringify({apiVersion:"v1",kind:"ConfigMap",metadata:{name:"phifact-status",namespace:process.env.NS},data:{"status.json":process.env.J}})')"
# Gửi qua stdin để lời nhắn có dấu cách, dấu nháy không bị shell bên kia hiểu nhầm
# shellcheck disable=SC2086
printf '%s' "$manifest" | $KUBECTL apply -f -
