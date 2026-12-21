# bash final2.sh : full-HD render + sound + encode of the three B-2 films, one at a time
OUT="$(pwd -W 2>/dev/null || pwd)/frames"; mkdir -p "$OUT/snd"; export PAGE=index2.html FRAMES="$OUT" LIMIT=1500
X=$(python -c "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe().replace(chr(92),'/'))")
for z in "a 432 canyon" "b 456 eclipse" "c 460 hunter"; do set -- $z
  node shoot.mjs "v=$1&w=1920&h=1080&sub=6&steps=56&f=$(seq -s, 0 $(($2-1)))&out=full_$1" || exit 1
  n=$(ls "$OUT/full_$1" | wc -l); echo "$1 frames $n of $2"; [ "$n" = "$2" ] || exit 1
  python sound2.py $1 "$OUT/snd/$1.wav" 9
  "$X" -y -v error -framerate 24 -i "$OUT/full_$1/%04d.png" -i "$OUT/snd/$1.wav" -shortest -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart ../logo-film-b2-$1-$3.mp4 || exit 1
  "$X" -y -v error -framerate 24 -i "$OUT/full_$1/%04d.png" -i "$OUT/snd/$1.wav" -shortest -vf scale=1280:-2:flags=lanczos -c:v libx264 -crf 30 -tune grain -preset fast -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart ../logo-film-b2-$1-$3-web.mp4 || exit 1
  ls -la ../logo-film-b2-$1-*; df -h /c | tail -1
done
