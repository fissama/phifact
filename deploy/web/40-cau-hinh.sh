#!/bin/sh
# Sinh /config.js từ biến môi trường lúc khởi động. Nhờ vậy cùng một image chạy được cho bản thử lẫn bản live.
# Chỉ dùng publishable key: file này ai mở web cũng đọc được.
set -eu
d=/tmp/phifact; mkdir -p "$d"
url="${SUPABASE_URL:-}"; key="${SUPABASE_KEY:-}"
case "$key" in sb_secret_*) echo "SUPABASE_KEY là secret key, từ chối chạy" >&2; exit 1;; esac
if printf %s "$url$key" | grep -q '[^A-Za-z0-9:/._-]'; then echo "SUPABASE_URL hoặc SUPABASE_KEY có ký tự lạ" >&2; exit 1; fi
if [ "${BAT_BUOC_DANG_NHAP:-1}" = 1 ] && { [ -z "$url" ] || [ -z "$key" ]; }; then
  echo "Thiếu SUPABASE_URL hoặc SUPABASE_KEY. Đặt BAT_BUOC_DANG_NHAP=0 nếu cố ý chạy không tài khoản." >&2; exit 1; fi
printf "const CONFIG={supabaseUrl:'%s',supabaseKey:'%s'};\n" "$url" "$key" > "$d/config.js"
