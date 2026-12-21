# Logo film

Short films in which the logo's three pieces are B-2 style flying wings that fly through orange grain clouds and settle into the logo.

| Film | Story |
|---|---|
| **`videos/logo-film-eclipse-final-web.mp4`** | The main film: clouds, a sun crossing, a chase, then an eclipse closes behind the formation and it becomes the logo |
| `videos/logo-film-b2-a-canyon-web.mp4` | The camera chases the formation through a cloud canyon |
| `videos/logo-film-b2-b-eclipse-web.mp4` | Silhouettes cross a giant sun |
| `videos/logo-film-b2-c-hunter-web.mp4` | The orange aircraft hunts the two silver ones |

`logo-film-web.mp4` is the first version with fighter jets. `logo-film-loop.mp4` is a seamless loop of the settled logo.

Made with Three.js and custom shaders, rendered frame by frame in headless Chrome. Sound is synthesised in Python.

## Build
Needs Node, Python (numpy, scipy, opencv-python, imageio-ffmpeg) and Chrome on Windows (path in `shoot.mjs`). In `ident/`, using bash:

```
npm install
python assets.py      # logo meshes and cloud volume
python assets2.py     # aircraft form on the same meshes
python build2.py      # writes film2.js
bash final2.sh        # renders all three in full HD

python build3.py      # writes film3.js, the main film
bash final3.sh        # score.py + full-HD render of the main film
```
