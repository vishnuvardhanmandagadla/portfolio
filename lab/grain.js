/* ==================================================================
   Grain gradient — ported from grain-noisy-texture/index.html
   Same field (extracted from the reference, B-spline upscaled in
   linear light), same smoke warp, same FILM grain (crisp gaussian
   speck per device pixel, re-rolled at 24fps) and dither.
   Only the tool UI and the "soft" grain branch are left out.
================================================================== */

const FIELD_WIDE =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAbCAIAAAC1C5slAAAFfUlEQVR4nG2Xa5LkKAyE9QJ7unb3755h73+7mQJtZAoo98Q4CLfbhc1HKiWw9n//k0wRTTFRUw3RSAvxLrZaaqhGiqWISKLlYJsqmTkVbxg5h+R7t8QvqnhC1x8+yxP+5z0MWhcq6orh58jVhb1limCAzCmrDeKKqNnu9Djy+1/FGOKiU6R4zpC7jwJxM9m5JYqewYmiA7F4qQYsTlHIpKAUBZUBrjo+odbba4AjAy/wtmICRKGRtNqeBrppLiCRzIOMmTGIc19PlQHijwZ4oGKX62JPt16Cc2HxDQeLQ7LDk2YBJe8Hn6GGgjEhQyYeXFEbNb+tCoNLiC3R4auXhJgnjMhY5ND5C5ZaTJ6MS8HtKJbBeEctHhMHR9HU5GnYhBuKBiadRYbZVCDUMKVyoLpoS2u8WAJkvmX81BzQAPd9jc0xs6L9zUOIi/I+R3naL4uGricoID/PnzDRc4ArGtioEgV2tFus5fzF51yslZHXFJYYy1LMMmBklgE3ky5DCt297lMbZD7wEdpVKdiNU180lRoUvFxhDQ1CKvv4mdZO8GLCOZ6g3422wiRMsW3YHS/I6wKv1E2rkVY4rKa70wflImTyPeZiwXnvQnNqEh+I7wR1e6dJpsqEDZd09WiKwpvMl9LRahgAlT3LW+u8VTRWtbppzuJCG+2Y1OsfCqErPLHKa3lLqq6gjO5wwJuw57IaI9V+iF+rbkGhzbEukO0wAazNV5kh3B+ghVUhOzQF+qyeUtZkdtQr6A4uLzSVYYXpL2kvcSbseIMJHJyA2cpzMuE+ftpvXgn+9BBDtoricqhBTGhwKpjQy6XQxLU1LZOag+b6mwZiz8KCjh+mNVt07uK+1oAxPrVsBa08VJKsSlo0CLNCkjqOhIZpwSuxilDcAPLOpEqURNr50x+S+DK+h/SLQFPeI81WJp/FlTZiyA5TFa6q8SeuOMpn1afTj5nepH9lXHAoyz1onDV65zBooi1JepOr49c5T+bzOEAMGey2csG1RGYGbRrlmUvSyRqMHaDpL4yHJcvEqYcHWm0L6D9eswjcl9w3pjqnjPmnKkMgZaR+k6dK5ydkkGvwX6aMhVyvvP+RdqPnhMEghjtoWpdwlKIxWXvAZHfX15dEYC0atSR/P/YOohR+0CwNVsrlpxzwhreEb77k+os0VML0o024tIboBJYzndjBWQv7cUtvmNfM+Z5/Alp34tAwXkxvKrLXMyUly783aUSBdTokqRQNozYN4QuapoX0ps09PNwiXN2xm5n5nhMJ+Ccgrul5FNpm/K0OafkmsGp6Xw2Jtvs8aVpDUFpoC2luPbx5a2BSwT7h58wcitJ7BuDuGdOqspRboY88tYeq7SOOYg1RLpDI4cc+xhmpCNJ0CNOaQiQnqLl7mAV9PfneThfUcr+3OQggsoYHFiBu7I+BQMMR89gL8lgHk3gJSxoHCoD68k1r0g6NT7ehOlgkVKSpXkH9WSZrIaxPgZkyQJwTQLVzqPRZ3qLnaisuZaBqWINosgqTf6OBkREpCdNwd2tul2l3a4aygyioFg3KJyc2sziQqYMXsVbdk+N1nE27ch3FcljNsjjWuSDo4qJpruE97Ha70KSb4RvKgGILCLVPMkfqe8x36pzcKaMiLi8XBfcbTDHEtzZc1rDNtUBqgGYPX0xI8tgNNBZ+N/sKv91u125AAc0G4rK2low5ZZqOme/Mwc8cpP0q05To8WXBtcz4uRiXRFfvGU2jgSnaR54VJghj4Vezv8K/qFB3RbBcYX1og++6s3M7m+Q5Ean3zMHyRA/RQKsMQiQaF7Op1KNCHgp3Qyd0KBsBCGZSRy5dYS/3V9iPMFgHkBrGScNGjNfZa9RnX8q0HJk+5c3C/j+II15n++w6zQAAAABJRU5ErkJggg==";

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;

uniform sampler2D uField;
uniform vec2  uRes;
uniform float uTime;
uniform float uAmount, uSize, uChroma;
uniform float uMotion, uSpeed, uFlow;
uniform float uSeed;
uniform vec3  uC1, uC2, uC3;
uniform float uColorMix;
uniform vec2  uLumaRange;
uniform vec2  uWind;          // drift of the smoke, in field units per second
uniform float uGust;          // 0..1 extra turbulence while air is blown through
uniform float uSilk;          // 0 = plain smoke; ~0.5 = a little silk: long soft folds that flow, with a faint sheen
uniform vec2  uOffset;        // extra drift already travelled (integrated in JS)
uniform float uSpread;        // < 0 off; 0..1 = the C palette spreads over the A palette
uniform vec3  uA1, uA2, uA3;  // palette the smoke spreads over

out vec4 outColor;

vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash13(i + vec3(0, 0, 0)), hash13(i + vec3(1, 0, 0)), f.x),
                 mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), f.x),
                 mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = p * 2.02 + vec3(11.3, 7.7, 3.1);
    a *= 0.5;
  }
  return v / 0.875;
}
float gSheen = 0.0;
vec2 smokeWarp(vec2 uv, float t) {
  float sp = uSpeed;
  vec2 adv = uWind * t * sp + uOffset;
  vec3 p = vec3(uv * uFlow + adv, t * 0.16 * sp);
  vec2 q = vec2(fbm(p), fbm(p + vec3(4.7, 2.3, 1.9))) - 0.5;
  vec3 p2 = vec3(uv * uFlow + adv + 2.1 * q, t * 0.13 * sp + 7.0);
  vec2 r = vec2(fbm(p2 + vec3(1.7, 9.2, 0.6)), fbm(p2 + vec3(8.3, 2.8, 4.1))) - 0.5;
  vec2 wv = (q * 0.7 + r) * 2.8;
  if (uSilk > 0.0) {
    // silk: broad parallel folds running across the drift, bent by the same noise
    // that moves the smoke, so they ripple like hanging cloth instead of billowing
    vec2 d = vec2(0.80, -0.60);
    float ph  = dot(uv * uFlow + adv, d) * 3.4 + (q.x + r.y) * 5.0 + t * 0.22 * sp;
    float ph2 = ph * 0.47 + 1.9 + q.y * 3.0;
    vec2 fold = vec2(-d.y, d.x) * (sin(ph) * 0.16 + sin(ph2) * 0.12);
    wv = mix(wv, wv * 0.72 + fold, uSilk);
    gSheen = cos(ph) * 0.6 + cos(ph2) * 0.4;      // light catching the crest of each fold
  }
  return clamp(wv, vec2(-0.6), vec2(0.6));
}
vec3 ramp3(float t, vec3 a, vec3 b, vec3 c) {
  t = clamp(t, 0.0, 1.0);
  return t < 0.5 ? mix(a, b, smoothstep(0.0, 1.0, t * 2.0))
                 : mix(b, c, smoothstep(0.0, 1.0, (t - 0.5) * 2.0));
}
vec3 ramp(float t) { return ramp3(t, uC1, uC2, uC3); }
vec3 texel(ivec2 p, ivec2 size) {
  return toLinear(texelFetch(uField, clamp(p, ivec2(0), size - 1), 0).rgb);
}
vec3 sampleField(vec2 uv) {
  ivec2 size = textureSize(uField, 0);
  vec2 t = uv * vec2(size) - 0.5;
  vec2 i = floor(t);
  vec2 f = t - i;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  float wx[4] = float[4](w0.x, w1.x, w2.x, w3.x);
  float wy[4] = float[4](w0.y, w1.y, w2.y, w3.y);
  ivec2 base = ivec2(i) - 1;
  vec3 c = vec3(0.0);
  for (int y = 0; y < 4; y++)
    for (int x = 0; x < 4; x++)
      c += texel(base + ivec2(x, y), size) * wx[x] * wy[y];
  return c;
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 uv = frag / uRes;

  ivec2 fs = textureSize(uField, 0);
  float fieldAspect = float(fs.x) / float(fs.y);
  float screenAspect = uRes.x / uRes.y;
  if (screenAspect > fieldAspect) uv.y = 0.5 + (uv.y - 0.5) * fieldAspect / screenAspect;
  else                            uv.x = 0.5 + (uv.x - 0.5) * screenAspect / fieldAspect;

  float density = 0.0;
  vec2 w = vec2(0.0);
  if (uMotion > 0.0) {
    w = smokeWarp(uv, uTime);
    uv = 0.5 + (uv - 0.5) * (1.0 - 0.34 * uMotion) + w * 0.30 * uMotion * (1.0 + 0.7 * uGust);
    density = (w.x + w.y) * 0.5;
  }

  vec3 lin = sampleField(uv);
  if (uMotion > 0.0) lin *= 1.0 + density * 0.55 * uMotion + gSheen * 0.16 * uSilk * uMotion;

  vec3 s = toSrgb(lin);
  float t = (dot(s, vec3(0.2126, 0.7152, 0.0722)) - uLumaRange.x)
          / max(uLumaRange.y - uLumaRange.x, 1e-4);
  vec3 mapped = ramp(t);
  if (uSpread >= 0.0) {
    // The C palette arrives as blown smoke, travelling from the bottom-right corner
    // to the top-left. The front is wide and wispy (noise stretched along the wind
    // and carried by the same warp as the gradient), and it does not paint a flat
    // band: it re-colours the real gradient stop by stop — glow first, shadows last.
    vec2 s0 = frag / uRes;
    float g = ((1.0 - s0.x) + (1.0 - s0.y)) * 0.5;
    vec2 np = s0 * vec2(screenAspect, 1.0);
    vec2 dir = vec2(-0.7071, -0.7071);
    float along = dot(np, dir), across = dot(np, vec2(dir.y, -dir.x));
    vec2 q = vec2(along, across) + w * 0.9;
    float n  = fbm(vec3(q.x * 1.05 - uTime * 0.42, q.y * 2.9, uTime * 0.12)) - 0.5;
    float n2 = fbm(vec3(q.x * 2.3 - uTime * 0.8, q.y * 7.5 + 4.1, uTime * 0.2)) - 0.5;
    float m = smoothstep(-0.46, 0.46, uSpread * 3.05 - 1.0 - (g + n * 0.72 + n2 * 0.22));
    float mh = smoothstep(0.0, 0.62, m);
    float mm = smoothstep(0.12, 0.82, m);
    float ml = smoothstep(0.3, 1.0, m);
    vec3 warm = mix(uA2, uC2, 0.7);
    vec3 k1 = ml < 0.5 ? mix(uA1, warm, ml * 2.0) : mix(warm, uC1, (ml - 0.5) * 2.0);
    mapped = ramp3(t, k1, mix(uA2, uC2, mm), mix(uA3, uC3, mh));
  }
  lin = mix(lin, mapped, uColorMix);
  lin = max(lin, vec3(0.0));

  outColor = vec4(toSrgb(lin), 1.0);
}`;

/* Pass 2 — full resolution. The gradient is smooth, so it is rendered small
   (pass 1) and only stretched here; the film grain and dither, which must be
   one speck per device pixel, are added on top. */
const FRAG_POST = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2  uRes;
uniform float uAmount, uSize, uChroma;
uniform float uSeed;
out vec4 outColor;
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec3 srgb = texture(uTex, gl_FragCoord.xy / uRes).rgb * 255.0;

  // FILM grain: crisp gaussian speck per device pixel, near-monochrome
  float L = dot(srgb, vec3(0.2126, 0.7152, 0.0722));
  vec2 cell = floor(gl_FragCoord.xy / uSize) + uSeed;
  float u1 = max(hash12(cell), 1e-4);
  float u2 = hash12(cell + 91.7);
  float r = sqrt(-2.0 * log(u1));
  float mono = r * cos(6.2831853 * u2);
  vec3 tint = vec3(hash12(cell + 17.3), hash12(cell + 53.1), hash12(cell + 29.9)) - 0.5;
  vec3 n = vec3(mono) + uChroma * 0.6 * tint;
  float amp = uAmount * mix(1.15, 0.82, smoothstep(60.0, 110.0, L));
  srgb += n * amp;

  // triangular dither: kills 8-bit banding in the deep tones
  vec2 h = fract(sin(vec2(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)),
                          dot(gl_FragCoord.xy, vec2(39.3468, 11.135)))) * 43758.5453);
  srgb += h.x + h.y - 1.0;

  outColor = vec4(srgb / 255.0, 1.0);
}`;

// the smooth gradient is drawn at this fraction of the canvas, then stretched
const FIELD_SCALE = 1; // full resolution — the user wants the original quality; do not lower it

const BASE = {
  amount: 13, size: 1, chroma: 0.3, animate: true,   // the saved "film" look
  motion: 0.6, speed: 0.8, flow: 2.0,                // smoke
  colorMix: 0, c1: "#150802", c2: "#c2410c", c3: "#ffd9a8",
  wind: [0.020, -0.012],                             // the original slow drift — do not change (user prefers it)
  gust: 0, offset: [0, 0],
  silk: 0,                                           // trial (2026-12-03): 0 turns the silk off again
  spread: -1, a1: "#FFFDFA", a2: "#FFDCC2", a3: "#FF5A14",
};

function hexToLinear(hex) {
  const n = parseInt((hex || "").replace("#", ""), 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
}

function lumaRange(img) {
  const c = document.createElement("canvas");
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  let lo = 1, hi = 0;
  for (let i = 0; i < d.length; i += 4) {
    const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
    if (l < lo) lo = l;
    if (l > hi) hi = l;
  }
  return [lo, hi];
}

/* Mounts the gradient on a canvas. Returns { set(cfg), destroy() }.
   Returns null when WebGL2 is unavailable (CSS fallback stays visible). */
export function createGrain(canvas, initial = {}) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
  if (!gl) return null;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cfg = { ...BASE, ...initial };
  if (reduced) { cfg.motion = 0; cfg.animate = false; }

  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const mk = frag => {
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, frag));
    gl.bindAttribLocation(p, 0, "aPos");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  };
  const prog = mk(FRAG), post = mk(FRAG_POST);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const U = {}, P = {};
  ["uField", "uRes", "uTime", "uMotion", "uSpeed", "uFlow",
   "uC1", "uC2", "uC3", "uColorMix", "uLumaRange", "uWind", "uGust", "uSilk", "uOffset", "uSpread", "uA1", "uA2", "uA3"]
    .forEach(n => { U[n] = gl.getUniformLocation(prog, n); });
  ["uTex", "uRes", "uAmount", "uSize", "uChroma", "uSeed"]
    .forEach(n => { P[n] = gl.getUniformLocation(post, n); });

  // small off-screen target for the smooth gradient (half-float when the GPU allows
  // rendering to it, so the deep tones keep their precision before the dither)
  const floatOK = !!gl.getExtension("EXT_color_buffer_float");
  const fbo = gl.createFramebuffer(), ftex = gl.createTexture();
  let fw = 0, fh = 0;
  const sizeTarget = () => {
    const w = Math.max(2, Math.ceil(canvas.width * FIELD_SCALE)), h = Math.max(2, Math.ceil(canvas.height * FIELD_SCALE));
    if (w === fw && h === fh) return;
    fw = w; fh = h;
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, ftex);
    gl.texImage2D(gl.TEXTURE_2D, 0, floatOK ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, floatOK ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ftex, 0);
  };

  let tex = null, range = [0, 1], seed = 0, last = 0, raf = 0, dead = false;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  };

  const draw = time => {
    if (!tex || !canvas.width || !canvas.height) return;
    sizeTarget();

    // pass 1 — the gradient, small
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, fw, fh);
    gl.useProgram(prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(U.uField, 0);
    gl.uniform2f(U.uRes, fw, fh);
    gl.uniform1f(U.uTime, time / 1000);
    gl.uniform1f(U.uMotion, cfg.motion);
    gl.uniform1f(U.uSpeed, cfg.speed);
    gl.uniform1f(U.uFlow, cfg.flow);
    gl.uniform3fv(U.uC1, hexToLinear(cfg.c1));
    gl.uniform3fv(U.uC2, hexToLinear(cfg.c2));
    gl.uniform3fv(U.uC3, hexToLinear(cfg.c3));
    gl.uniform1f(U.uColorMix, cfg.colorMix);
    gl.uniform2f(U.uLumaRange, range[0], range[1]);
    gl.uniform2f(U.uWind, cfg.wind[0], cfg.wind[1]);
    gl.uniform1f(U.uSpread, cfg.spread);
    gl.uniform1f(U.uGust, cfg.gust);
    gl.uniform1f(U.uSilk, cfg.silk);
    gl.uniform2f(U.uOffset, cfg.offset[0], cfg.offset[1]);
    gl.uniform3fv(U.uA1, hexToLinear(cfg.a1));
    gl.uniform3fv(U.uA2, hexToLinear(cfg.a2));
    gl.uniform3fv(U.uA3, hexToLinear(cfg.a3));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // pass 2 — stretch it to the canvas and lay the film grain over it
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(post);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, ftex);
    gl.uniform1i(P.uTex, 1);
    gl.uniform2f(P.uRes, canvas.width, canvas.height);
    gl.uniform1f(P.uAmount, cfg.amount);
    gl.uniform1f(P.uSize, cfg.size);
    gl.uniform1f(P.uChroma, cfg.chroma);
    gl.uniform1f(P.uSeed, seed);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let visible = true;
  const frame = t => {
    if (dead) return;
    if (cfg.steady) {
      // Pre-built project-page gradient. It only draws while it sits in an open project
      // page, and it HOLDS its last frame while that page is growing or shrinking
      // (html[data-pjhold]) — so the transition itself is pure compositing: nothing is
      // drawn, nothing is resized, nothing can flash.
      raf = requestAnimationFrame(frame);
      if (document.documentElement.dataset.pjhold === "1" || !canvas.closest(".proj")) return;
      const r = canvas.getBoundingClientRect();
      if (r.bottom < -80 || r.top > window.innerHeight + 80) return;
      if (cfg.animate && t - last > 1000 / 24) { seed = Math.floor(Math.random() * 997); last = t; }
      draw(t);
      return;
    }
    if (!visible) return;
    if (cfg.animate && t - last > 1000 / 24) {
      seed = Math.floor(Math.random() * 997);
      last = t;
    }
    // a case-study layer covering the page: gradients underneath stop drawing
    if (!(document.documentElement.dataset.cover === "1" && !canvas.closest(".proj"))) draw(t);
    if (cfg.animate || cfg.motion > 0) raf = requestAnimationFrame(frame);
  };
  const kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
  // Deliberately NOT repainted in the same frame as a resize (this is how the first
  // build behaved, and the user wants it kept): a canvas is cleared to black when
  // its size changes, so a gradient that is being resized — the Contact D frame while
  // it grows, a skills pill while it widens — goes black while it moves and blinks
  // back as the motion eases out. Do not add a synchronous draw() here.
  // Also tried and removed (2026-12-03): skipping the draw that a resize is about to
  // wipe, and scissoring to the on-screen rows. Both made the expansion smoother and
  // both weakened the blink — the brief stall on each resize is part of how it looks.
  // cfg.steady (project pages only): repaint in the same frame, so a gradient that has
  // just been created or resized never shows a black frame. The home page does NOT use
  // this — its black-while-resizing blink is wanted.
  const onResize = () => {
    // a parked (pre-built, off-screen) gradient is left alone: resizing and repainting it
    // there would cost a slow frame that could land in the middle of the next page opening
    if (cfg.steady && !canvas.closest(".proj")) return;
    resize(); if (cfg.steady) draw(performance.now()); kick();
  };

  // only spend GPU time on gradients that are actually on screen
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) kick();
  }, { rootMargin: "120px" });
  io.observe(canvas);
  const ro = new ResizeObserver(onResize);

  const img = new Image();
  img.onload = () => {
    if (dead) return;
    range = lumaRange(img);
    tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    ro.observe(canvas);
    if (cfg.steady) { resize(); draw(performance.now()); kick(); }   // one real paint now, to finish the start-up early
    else onResize();
    canvas.dataset.ready = "1";
  };
  img.src = FIELD_WIDE;

  return {
    redraw() { if (!tex) return false; resize(); draw(performance.now()); return true; },   // paint now, in this frame
    set(next) {
      Object.assign(cfg, next);
      if (reduced) { cfg.motion = 0; cfg.animate = false; }
      kick();
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
