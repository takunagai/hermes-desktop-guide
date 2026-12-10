#!/bin/zsh
# マウスを論理座標 x,y へ動かし、その直下の容器をスクロールする（最前面が Hermes のときだけ）。
# 使い方: scroll.sh <x> <y> [行数(既定 40)] [向き: -10 で下（既定）、10 で上]。1 画面ぶんは 12〜16 行が目安。
set -u
D=$(cd "$(dirname "$0")" && pwd)
FRONT=$(osascript -e 'tell application "System Events" to get name of first application process whose frontmost is true')
[ "$FRONT" = "Hermes" ] || { echo "ABORT: frontmost=$FRONT"; exit 1; }
cliclick m:$1,$2; sleep 0.2
uv run --quiet --with pyobjc-framework-Quartz python "$D/scroll.py" ${3:-40} ${4:--10}
sleep 0.6
echo "scrolled"
