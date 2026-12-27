#!/usr/bin/env bash
# 개발 서버 주소를 VS Code 내장 브라우저의 새 탭으로 연다. 사용법: bash open.sh [주소]
set -euo pipefail
url="${1:-http://127.0.0.1:4000/}"
cd "$(dirname "$0")/../../.."
mkdir -p .vscode
rm -f .vscode/open-local-*.html
# 같은 파일을 다시 열면 VS Code가 기존 탭을 재사용해 이동하지 않으므로 이름을 매번 바꾼다
page=".vscode/open-local-$(date +%s%N).html"
printf '<!doctype html><meta charset="utf-8"><title>Type Recall</title><script>location.replace("%s")</script>\n' "$url" > "$page"
code "$page"
