# bash final3.sh : full-HD render + score + encode of the combined Eclipse film
OUT="$(pwd -W 2>/dev/null || pwd)/frames"; mkdir -p "$OUT"; export PAGE=index3.html FRAMES="$OUT" LIMIT=1200; N=547
X=$(python -c "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe().replace(chr(92),'/'))")
python score.py "$OUT/s.wav" 1.5 || exit 1
node shoot.mjs "v=d&w=1920&h=1080&sub=6&steps=56&f=$(seq -s, 0 $((N-1)))&out=d"; n=$(ls "$OUT/d" | wc -l); echo "frames $n"; [ "$n" = $N ] || exit 1
"$X" -y -v error -framerate 24 -i "$OUT/d/%04d.png" -i "$OUT/s.wav" -shortest -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 320k -movflags +faststart ../logo-film-eclipse-final.mp4 &
"$X" -y -v error -framerate 24 -i "$OUT/d/%04d.png" -i "$OUT/s.wav" -shortest -vf scale=1280:-2:flags=lanczos -c:v libx264 -crf 29 -tune grain -preset fast -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart ../logo-film-eclipse-final-web.mp4 &
wait; "$X" -hide_banner -i ../logo-film-eclipse-final.mp4 -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "Duration|^ +(I|LRA|Peak):"; ls -la ../logo-film-eclipse-final*
