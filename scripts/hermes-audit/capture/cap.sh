#!/bin/zsh
# 新しいインターフェース（v1.0.0〜）用の撮影。論理座標でクリックして撮り、OCR でマスクした確認用画像を作る。
# 使い方: SHOTS=<出力ディレクトリ> cap.sh <name> [x y | - -] [クリック後の待ち秒] [撮影前にマウスを退避する x,y]
#   出力: $SHOTS/raw/<name>.png（原寸。読まない）、$SHOTS/view/<name>.png（マスク済み・ウィンドウ切り出し。読むのはこれ）
#   前提: Hermes のウィンドウが位置 (40,44)・サイズ 1420x900。view 上の点 (vx,vy) をクリックするには x=vx+40, y=vy+44 を渡す。
#   LOGICAL_WIDTH はディスプレイの論理幅（「スペースを拡大」なら 1800、既定の拡大なら 1512）。撮影画像の幅 / 2 で確かめる。
#   最前面が Hermes でなければ中断する（クリックが別のアプリへ飛ぶのを防ぐ）。
set -u
S=${SHOTS:?SHOTS に出力ディレクトリを指定}
LOGICAL_WIDTH=${LOGICAL_WIDTH:-1800}
mkdir -p $S/raw $S/masked $S/view
NAME=$1; X=${2:--}; Y=${3:--}; W=${4:-1.4}; PARK=${5:-}
FRONT=$(osascript -e 'tell application "System Events" to get name of first application process whose frontmost is true')
[ "$FRONT" = "Hermes" ] || { echo "ABORT: frontmost=$FRONT"; exit 1; }
if [ "$X" != "-" ]; then cliclick c:$X,$Y; sleep $W; fi
if [ -n "$PARK" ]; then cliclick m:$PARK; sleep 0.3; fi
screencapture -x -D 1 $S/raw/$NAME.png
screenshot-masker $S/raw/$NAME.png -o $S/masked --method fill > $S/masked/$NAME.log 2>&1; RC=$?
if [ $RC -gt 1 ]; then echo "masker error rc=$RC"; exit 2; fi
sips -Z $LOGICAL_WIDTH $S/masked/$NAME.png --out $S/view/_full.png >/dev/null 2>&1
sips -c 900 1420 --cropOffset 44 40 $S/view/_full.png --out $S/view/$NAME.png >/dev/null 2>&1
echo "ok $NAME detections=$(grep -c . $S/masked/$NAME.log)"
