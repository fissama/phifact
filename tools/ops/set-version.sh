#!/usr/bin/env bash
# Đổi tag image trong bản clone của phifact-infra. Workflow `rollout` gọi.
#   set-version.sh <thư mục infra> live|staging <tag>
set -euo pipefail
case "$2" in live) f="$1/deploy/phifact/web.yaml" ;; staging) f="$1/deploy/phifact-staging/web.yaml" ;; *) echo "::error::Không có môi trường '$2'"; exit 1 ;; esac
[[ "$3" =~ ^[A-Za-z0-9._-]+$ ]] || { echo "::error::Số bản không hợp lệ: $3"; exit 1; }
sed -E "s#(image: [^ ]+/phifact/phifact-web:)[A-Za-z0-9._-]+#\1$3#" "$f" > "$f.moi" && cat "$f.moi" > "$f" && rm "$f.moi"
grep -q "/phifact/phifact-web:$3\$" "$f" || { echo "::error::Không thấy image phifact-web trong $f"; exit 1; }
