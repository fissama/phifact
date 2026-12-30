#!/usr/bin/env bash
# In phần của một phiên bản trong CHANGELOG.md.  ghi-chu.sh 0.2.0
set -euo pipefail
awk -v v="## $1 " 'index($0 " ",v)==1{c=1;next} /^## /{c=0} c' "$(git rev-parse --show-toplevel)/CHANGELOG.md" | sed -e '/./,$!d'
