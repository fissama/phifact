#!/usr/bin/env bash
# Kiểm quy ước gitflow của một PR.  kiem-pr.sh <tiêu đề> <nhánh nguồn> <nhánh đích>
set -euo pipefail
title="$1"; from="$2"; to="$3"; loi() { echo "::error::$1"; exit 1; }
[[ "$title" =~ ^(feat|fix|docs|style|refactor|perf|test|chore|ci|build|deploy|art|release)(\([a-z0-9._/-]+\))?!?:\ .+ ]] || loi "Tiêu đề PR phải theo '<type>(<scope>): <nội dung>', ví dụ 'fix(battle): …'"
case "$to" in
  main)
    [[ "$from" =~ ^(release|hotfix)/([0-9]+\.[0-9]+\.[0-9]+)$ ]] || loi "main chỉ nhận release/X.Y.Z hoặc hotfix/X.Y.Z, không nhận '$from'"
    so="${BASH_REMATCH[2]}"; co="$(node -p "require('./package.json').version")"
    [ "$co" = "$so" ] || loi "Nhánh là $so nhưng package.json ghi $co"
    cuoi="$(git tag --list 'v[0-9]*.[0-9]*.[0-9]*' --sort=-v:refname | head -1)"; cuoi="${cuoi#v}"
    if [ -n "$cuoi" ] && { [ "$cuoi" = "$so" ] || [ "$(printf '%s\n%s\n' "$cuoi" "$so" | sort -V | tail -1)" != "$so" ]; }; then loi "$so phải lớn hơn bản mới nhất $cuoi"; fi
    [ -n "$("$(dirname "$0")/ghi-chu.sh" "$so")" ] || loi "CHANGELOG.md chưa có phần '## $so'" ;;
  develop|release/*|hotfix/*) [[ "$from" =~ ^(feature|feat|fix|art|docs|chore|ci|refactor|perf|test|dependabot)/ ]] || loi "Tên nhánh '$from' phải bắt đầu bằng feature/, fix/, art/, docs/ hoặc chore/" ;;
  *) loi "Không nhận PR vào '$to'" ;;
esac
echo "Đúng quy ước."
