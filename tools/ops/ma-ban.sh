#!/usr/bin/env bash
# Mã nội dung của một commit: chỉ tính những file vào image. Tài liệu, tranh nguồn, test đổi thì mã vẫn giữ.
#   ma-ban.sh [commit]
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
git ls-tree -r "${1:-HEAD}" -- game tools package.json package-lock.json deploy/web | { grep -v $'\ttools/ops/' || true; } | git hash-object --stdin | cut -c1-12
