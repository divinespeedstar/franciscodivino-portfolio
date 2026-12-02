#!/bin/zsh
# Corta e converte os Reels da curadoria para o mural da v2.
# reels-curadoria.txt: saída|chave|início (s) · reels-origens.txt: chave|arquivo de origem
# Saída: public/v2/reels/reel-<saída>.mp4 (540×960, H.264 CRF 28, sem áudio, ≤ 700 KB) + .webp (pôster ≤ 60 KB)
S=${0:a:h}
O=${S:h:h}/public/v2/reels
mkdir -p "$O"
while IFS='|' read out key start; do
  src=$(grep "^$key|" "$S/reels-origens.txt" | cut -d'|' -f2)
  src=${src/#\~/$HOME}
  for dur in 7 6.5 6; do
    ffmpeg -v error -y -ss $start -t $dur -i "$src" -an \
      -vf "scale=540:960:force_original_aspect_ratio=increase,crop=540:960,fps=30,format=yuv420p" \
      -c:v libx264 -preset slower -crf 28 -profile:v high -movflags +faststart "$O/reel-$out.mp4" < /dev/null
    sz=$(stat -f %z "$O/reel-$out.mp4"); [ $sz -le 716800 ] && break
  done
  [ $sz -gt 716800 ] && echo "AVISO: $out não coube em 700 KB nem com 6 s; tire da curadoria"
  ffmpeg -v error -y -ss $(printf "%.1f" $(echo "$start+0.6" | bc)) -i "$src" -frames:v 1 \
    -vf "scale=540:960:force_original_aspect_ratio=increase,crop=540:960" -c:v libwebp -quality 70 "$O/reel-$out.webp" < /dev/null
  echo "$out dur=$dur mp4=$(stat -f %z $O/reel-$out.mp4) webp=$(stat -f %z $O/reel-$out.webp)"
done < "$S/reels-curadoria.txt"
