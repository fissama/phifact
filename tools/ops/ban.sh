#!/usr/bin/env bash
# Các bước gitflow. Mỗi lệnh làm trong một thư mục riêng cạnh repo (git worktree), không đụng tới file đang dở của bạn.
#   ban.sh tinh-nang <tên>                 nhánh feature/<tên> từ develop
#   ban.sh phat-hanh minor|patch|major|X.Y.Z   nhánh release/X.Y.Z từ develop, tăng số, viết CHANGELOG, đẩy lên
#   ban.sh va-gap [X.Y.Z]                  nhánh hotfix/X.Y.Z từ main để sửa gấp
#   ban.sh ve-develop                      mang main về develop sau khi phát hành
#   ban.sh don                             gỡ các thư mục ../phifact-wt đã gộp xong
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"; repo="$PWD"; WT="$(dirname "$repo")/phifact-wt"; WEB=https://github.com/fissama/phifact
loi() { echo "Lỗi: $1" >&2; exit 1; }
git fetch -q origin --tags --prune
cuoi="$(git tag --list 'v[0-9]*.[0-9]*.[0-9]*' --sort=-v:refname | head -1)"
tang() { # <số> <kiểu>
  IFS=. read -r a b c <<< "$1"
  case "$2" in major) echo "$((a+1)).0.0" ;; minor) echo "$a.$((b+1)).0" ;; patch) echo "$a.$b.$((c+1))" ;; *) [[ "$2" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] && echo "$2" || loi "Kiểu phải là minor, patch, major hoặc X.Y.Z" ;; esac; }
moi() { # <nhánh> <gốc>
  [ ! -e "$WT/$1" ] || loi "Đã có $WT/$1"; mkdir -p "$(dirname "$WT/$1")"; git worktree add -q "$WT/$1" -b "$1" --no-track "$2"; cd "$WT/$1"; }
ghi() { # <số> <gốc so sánh>: tăng số trong package.json và viết CHANGELOG
  npm pkg set version="$1" >/dev/null; npm install --package-lock-only --ignore-scripts --no-audit --no-fund >/dev/null
  { echo "# Nhật ký phiên bản"; echo; echo "## $1 ($(date +%d/%m/%Y))"; echo
    git log --no-merges --format='%s' ${2:+"$2"..}HEAD | grep -E '^(feat|fix|perf)(\([^)]*\))?!?: ' | sed -E 's/^/- /' || echo "- Bản vá"
    echo; if [ -f CHANGELOG.md ]; then sed '1,2d' CHANGELOG.md; fi; } > .cl && mv .cl CHANGELOG.md
  git add package.json package-lock.json CHANGELOG.md; git commit -qm "chore(release): $1"; }
pr() { # <nhánh> <đích> <tiêu đề>
  git push -q -u origin "$1"
  if command -v gh >/dev/null && gh auth status >/dev/null 2>&1; then gh pr create --base "$2" --head "$1" --title "$3" --body "$4"
  else echo "Mở PR vào $2, đặt tiêu đề '$3':"; echo "  $WEB/compare/$2...$1?expand=1"; fi; }
case "${1:-}" in
  tinh-nang) [[ "${2:-}" =~ ^[a-z0-9][a-z0-9-]*$ ]] || loi "Cần tên không dấu, ví dụ: ban.sh tinh-nang nhac-nen"
    moi "feature/$2" origin/develop; echo "Làm việc ở $PWD. Xong thì commit, push và mở PR vào develop (gộp kiểu squash)." ;;
  phat-hanh) so="$(tang "${cuoi#v}" "${2:?minor, patch, major hoặc X.Y.Z}")"; [ -n "$cuoi" ] || [[ "$2" =~ \. ]] || loi "Chưa có bản nào, hãy ghi rõ số: ban.sh phat-hanh 0.1.0"
    moi "release/$so" origin/develop; ghi "$so" "$cuoi"; pr "release/$so" main "release: $so" "Phát hành $so. Gộp bằng **merge commit**, không squash."
    echo "Bản thử sẽ chạy $so. Sửa lỗi thì commit thêm vào $PWD. Ổn thì gộp PR." ;;
  va-gap) [ -n "$cuoi" ] || loi "Chưa có bản nào để vá"; so="$(tang "${cuoi#v}" "${2:-patch}")"
    moi "hotfix/$so" origin/main; ghi "$so" HEAD
    echo "Sửa lỗi ở $PWD, thêm một dòng vào CHANGELOG.md, commit, rồi: git push -u origin hotfix/$so"; echo "Mở PR vào main: $WEB/compare/main...hotfix/$so?expand=1 (gộp bằng merge commit)" ;;
  ve-develop) git merge-base --is-ancestor origin/main origin/develop && { echo "develop đã có đủ main."; exit 0; }
    moi "chore/ve-develop-${cuoi#v}" origin/develop; git merge -q --no-edit origin/main || loi "Xung đột, sửa ở $PWD rồi commit và push"
    pr "chore/ve-develop-${cuoi#v}" develop "chore(release): bring ${cuoi} back to develop" "Gộp bằng **merge commit**." ;;
  don) git worktree list --porcelain | sed -n 's/^worktree //p' | { grep "^$WT/" || true; } | while read -r w; do n="$(git -C "$w" rev-parse --abbrev-ref HEAD)"
      if [ -z "$(git -C "$w" status --porcelain)" ] && ! git ls-remote --exit-code -q origin "refs/heads/$n" >/dev/null && git cherry origin/develop "$n" | { ! grep -q '^+'; }; then git worktree remove "$w" && echo "Đã gỡ $w"; else echo "Giữ $w (còn nhánh trên GitHub, file dở, hoặc commit chưa gộp)"; fi; done ;;
  *) sed -n '2,8p' "$0"; exit 1 ;;
esac
