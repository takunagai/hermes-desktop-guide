#!/bin/zsh
# 設定画面の全サブページを撮る（v0.22.1 のアコーディオン式サイドバー: 選択中の画面だけ子項目が開く）。
# v0.23.0: モデルの子が 5 個（サブエージェントが詳細から移動）、詳細の子が 5 個。
# v0.23.6: 下の座標表のまま 51 枚すべて着弾した（2026-12-03）。y はどれか 1 画面を開いた状態で測ると区切りの隙間がずれて見えるので、
#   測り直すときは全画面を畳んだ状態の撮影から読む。
#   「Web アクセス」（ゲートウェイの直下、子なし）はリモート接続中は出ないため表に含めない。ローカル接続で撮るときは
#   ゲートウェイより下の y が 1 行（STEP）ずつ下がるので、別途 shot.sh で撮る。
# 前提: calibrate.sh 済みで設定モーダルが開き、「チャット」が選択されている（t_chat を撮った直後の状態）。
#   選択中の画面が違う場合は PREV_Y / PREV_N をその画面の y と子の数に合わせる。
# 使い方: SHOTS=<出力ディレクトリ> capture_subpages.sh
# 座標は縮小画像（1280 幅）基準。y は全画面を畳んだときの各画面の位置、STEP は 1 行の高さ。
# 画面構成が変わったら 00_calibrate_s.png で読み直して SECTIONS を直す。撮影後は必ずパンくずを一覧化して着弾を確かめる。
set -u
S=$(cd "$(dirname "$0")" && pwd)/shot.sh
STEP=21.3
# name|畳んだときの y|子ごとのスクロール枚数（個数 = 子の数）
SECTIONS=(
  "02_model|83|0 1 3 2 2"
  "03_chat|104.3|0 0"
  "04_appearance|125.6|2 2 2 2 2 1"
  "05_workspace|146.9|2 2 2"
  "06_safety|168.2|2 2 2"
  "07_browser|189.5|1 1"
  "07v_vault|210.8|1 1"
  "08_memory|232.1|2 2"
  "09_voice|253.4|2 2 2"
  "10_advanced|274.7|2 2 2 2 2"
  "11_notifications|296|1 1"
  "12_billing|317.3|1 1"
  "13_providers|345.4|2 3 1 3"
  "14_gateway|366.7|2 2 1"
  "15_keybinds|388|4 0 0"
  "16_tools|409.3|3 2"
  "18_sessions|430.6|2 1"
)
PREV_Y=${PREV_Y:-104.3}; PREV_N=${PREV_N:-2}
for spec in $SECTIONS; do
  NAME=${spec%%|*}; REST=${spec#*|}; BASE=${REST%%|*}; PAGES=(${=REST#*|})
  # 上で開いている画面があれば、その子の数だけ下にずれた位置をクリックする
  if (( BASE > PREV_Y )); then CY=$(( BASE + STEP * PREV_N )); else CY=$BASE; fi
  $S "${NAME}_a" 130 $CY ${PAGES[1]} 980,350 || exit 1
  for j in $(seq 2 ${#PAGES}); do
    $S "${NAME}_$(printf "\\x$(printf %x $((96 + j)))")" 140 $(( BASE + STEP * j )) ${PAGES[$j]} 980,350 || exit 1
  done
  PREV_Y=$BASE; PREV_N=${#PAGES}
done
# v0.23.6: セッションの直下に「バックアップと移行」（子なし）。畳んだときの y は 452、その下に区切り。
$S 18b_backup_a 130 $(( 452 + STEP * PREV_N )) 2 980,350 || exit 1
# プラグイン（設定ページを持つプラグインの数だけ子項目が出る。PLUGIN_KIDS に数を渡す。v0.23.6 実機は 2）と情報
PLUGIN_KIDS=${PLUGIN_KIDS:-2}
$S 17_plugins_a 130 480.7 1 980,350 || exit 1
$S 19_about_a 130 $(( 509 + STEP * PLUGIN_KIDS )) 2 980,350 || exit 1
$S 19_about_b 140 $(( 509 + STEP * 2 )) 1 980,350 || exit 1
echo ALL DONE
