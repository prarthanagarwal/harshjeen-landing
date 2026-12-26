import { useEffect, useRef } from "react";

const vertex = `attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`;

// Works in painting pixels (1672 x 941, y down), so every number below can be read off the artwork.
const fragment = `
precision highp float;
uniform sampler2D uArt, uMask;
uniform vec2 uRes;
uniform float uTime, uFocus, uDusk, uWide;
const vec2 ART = vec2(1672., 941.);

// phones load a narrower cut of the painting, taken around the same focus point
vec3 art(vec2 p) {
  return texture2D(uArt, vec2((p.x - (ART.x - uWide) * uFocus) / uWide, p.y / ART.y)).rgb;
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 7.) * .28 + noise(p * 4.3 + 19.) * .17; }

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float cover = max(uRes.x / ART.x, uRes.y / ART.y);
  vec2 px = (frag - (uRes - ART * cover) * vec2(uFocus, 1.)) / cover;
  vec3 mask = texture2D(uMask, px / ART).rgb;
  vec3 day = art(px);
  // only blue pixels are water, so trees standing in front of the lake keep still
  float leaves = mask.r, water = mask.g * smoothstep(.22, .38, day.b - day.r), sky = mask.b, t = uTime;
  vec2 shift = vec2(0.);

  if (leaves > .01) {
    float gust = .3 + noise(vec2(px.x * .0024 + t * .38, px.y * .0016)) * 1.1;
    float phase = px.x * .045 + px.y * .03;
    vec2 flutter = vec2(sin(t * 2.1 + phase) + .5 * sin(t * 3.7 + phase * 1.9), .6 * cos(t * 1.7 + phase * 1.3));
    vec2 sway = vec2(sin(t * .7 + px.y * .004), .35 * sin(t * .9 + px.x * .006));
    shift += leaves * gust * (flutter * 1.2 + sway * mix(1.6, 4.2, step(px.y, 540.)));
  }
  if (water > .01) shift += water * vec2(sin(px.y * .5 + t * 1.5 + noise(px * .03) * 6.) * 1.7, sin(px.x * .05 + t) * .6);
  if (sky > .01) shift += sky * (vec2(fbm(px * .007 + vec2(t * .05, 0.)), fbm(px * .007 + vec2(9., t * -.04))) - .5) * 20. * smoothstep(530., 390., px.y); // still by the horizon, or the towers bend

  vec3 col = art(px - shift);
  float lum = dot(col, vec3(.3, .59, .11));

  // cloud shadows travelling over the land
  if (sky < .99) col *= 1. + (1. - sky) * (fbm(vec2(px.x * .0017 + t * .035, px.y * .0042)) - .46) * .62;
  if (water > .01) col += water * smoothstep(.84, 1., noise(vec2(px.x * .11 + t * .5, px.y * .8 - t * .7))) * mix(.42, .16, uDusk);

  if (uDusk > .5) {
    float high = clamp(px.y / 600., 0., 1.);
    float cloud = sky * smoothstep(.58, .9, lum);
    vec3 night = mix(vec3(lum), col, .6) * vec3(.27, .33, .56);
    vec3 glow = vec3(.62, .3, .16) * pow(high, 7.);
    vec3 dome = mix(vec3(.035, .05, .16), vec3(.3, .22, .42), pow(high, 1.7)) + glow;
    dome = mix(dome, dome * 1.25 + vec3(.2, .11, .13), cloud * .85);
    vec2 cell = floor(px / 6.);
    float star = step(.988, hash(cell)) * smoothstep(1.5, .2, length(px - (cell + .5) * 6.)) * (.55 + .45 * sin(t * 1.6 + hash(cell + 4.) * 40.));
    dome += star * smoothstep(430., 90., px.y) * (1. - cloud);
    // blue pixels fill the gaps between leaves; near the horizon the painting shows through, towers and all
    float open = max(sky, smoothstep(.5, .7, day.b) * step(px.y, 520.));
    vec3 land = night + glow * exp(-max(px.y - 590., 0.) / 26.) * .55 * smoothstep(1300., 1150., px.x);
    col = mix(land, mix(dome, night * 1.25 + glow * .8, smoothstep(490., 585., px.y)), open);
    col += water * vec3(.2, .1, .08) * smoothstep(800., 655., px.y);

    // windows: on pale walls in the city, far shore and village, and on the glass towers
    float wall = smoothstep(0., .1, day.r - day.b) * smoothstep(.02, -.03, day.g - day.r) * smoothstep(.38, .5, dot(day, vec3(.3, .59, .11)));
    wall *= step(px.x, 1180.) * step(604., px.y) * (1. - step(480., px.x) * step(692., px.y)) * step(px.y, 786.);
    wall += step(abs(px.x - 1069.5), 8.) * step(abs(px.y - 603.), 29.) + step(abs(px.x - 1112.5), 8.) * step(abs(px.y - 610.), 23.);
    vec2 win = px / vec2(3.6, 4.4);
    float lit = wall * step(.52, hash(floor(win) + 2.)) * step(.32, fract(win.x)) * step(.36, fract(win.y));
    col += lit * vec3(1., .66, .28) * (.72 + .28 * sin(t * .5 + hash(floor(win)) * 60.));
    float near = length((px - vec2(1410., 660.)) / vec2(1., .8));
    col += (1. - sky) * vec3(.3, .42, .66) * exp(-near * near / 26000.) * .42;

    // the laptop is the one thing left on: its screen keeps the painting's daylight
    vec3 q = vec3(
      dot(vec3(-.0035757736, -.0011093514, 5.6415238), vec3(px, 1.)),
      dot(vec3(-.00045096967, -.0024228567, 1.9926882), vec3(px, 1.)),
      dot(vec3(-.00078346707, -.00033974046, 1.), vec3(px, 1.)));
    vec2 s = q.xy / q.z;
    vec2 edge = smoothstep(vec2(0.), vec2(.012), s) * smoothstep(vec2(1.), vec2(.988), s);
    col = mix(col, day, edge.x * edge.y);
  }

  // leaves drifting off the tree by day, fireflies over the grass by night
  for (int i = 0; i < 7; i++) {
    float n = float(i), seed = hash(vec2(n, 3.7));
    if (uDusk > .5) {
      vec2 at = vec2(720. + seed * 860. + sin(t * .23 + n * 2.) * 70., 800. - hash(vec2(n, 9.)) * 130. + sin(t * .41 + n) * 26.);
      col += vec3(1., .82, .34) * exp(-length(px - at) * .32) * smoothstep(-.1, .8, sin(t * .9 + n * 1.7));
    } else {
      float p = fract(t / (15. + n * 2.6) + seed);
      vec2 d = px - vec2(1500. - n * 30. - p * 1080. + sin(p * 17. + n) * 34., 150. + seed * 220. + p * 520. + cos(p * 21. + n) * 18.);
      float a = t * 1.1 + n * 2.;
      d = mat2(cos(a), -sin(a), sin(a), cos(a)) * d;
      d.y *= 2.1 / (.35 + abs(cos(t * 1.7 + n)));
      float leaf = smoothstep(7., 5.2, length(d)) * smoothstep(0., .05, p) * smoothstep(1., .88, p);
      col = mix(col, mix(vec3(.5, .55, .12), vec3(.86, .74, .22), hash(vec2(n, 1.))), leaf);
    }
  }
  gl_FragColor = vec4(col, 1.);
}`;

const load = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

/** Compiles the scene. Returns a draw function, or null when the browser cannot run it. */
async function prepare(canvas: HTMLCanvasElement, images: HTMLImageElement[], dusk: boolean) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  // Compiling can take seconds the first time. Asking for the result any earlier would freeze the page.
  const compile = gl.getExtension("KHR_parallel_shader_compile");
  while (compile && !gl.getProgramParameter(program, compile.COMPLETION_STATUS_KHR))
    await new Promise((resolve) => setTimeout(resolve, 50));
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  ["uArt", "uMask"].forEach((name, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, images[unit]!);
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(at(name), unit);
  });
  gl.uniform1f(at("uDusk"), dusk ? 1 : 0);
  gl.uniform1f(at("uWide"), (images[0]!.naturalWidth / images[0]!.naturalHeight) * 941);
  const [res, time, focus] = [at("uRes"), at("uTime"), at("uFocus")];

  return (seconds: number, focusX: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(res, canvas.width, canvas.height);
    gl.uniform1f(time, seconds);
    gl.uniform1f(focus, focusX);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/** The hillside painting, moving. The plain image stays underneath for slow or missing WebGL. */
export function Scene({ alt, dusk = false }: { alt: string; dusk?: boolean }) {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = image.current!;
    const el = canvas.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let draw: Awaited<ReturnType<typeof prepare>> = null;
    let frame = 0;
    let seconds = 0;
    let last = 0;
    let focus = 0.5;
    let painting = "";
    let gone = false;

    const tick = (now: number) => {
      seconds += Math.min(now - last, 50) / 1000;
      last = now;
      draw?.(seconds, focus);
      frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      // the painting is 1.6 MP, so drawing many more pixels than that only costs battery
      const area = el.clientWidth * el.clientHeight || 1;
      const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(2.2e6 / area));
      el.width = Math.round(el.clientWidth * scale);
      el.height = Math.round(el.clientHeight * scale);
      focus = parseFloat(getComputedStyle(img).objectPosition) / 100;
      draw?.(still ? 3 : seconds, focus);
    };
    const start = async () => {
      painting = img.currentSrc || img.src;
      const images = await Promise.all([painting, "/art/hero-mask.webp"].map(load)).catch(
        () => null,
      );
      if (!images || gone) return;
      const ready = await prepare(el, images, dusk);
      if (!ready || gone) return;
      draw = ready;
      resize();
      el.dataset["ready"] = "";
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(el);
    const view = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry?.isIntersecting) return;
        if (!painting) void start();
        if (still) return;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "200px" },
    );
    view.observe(el);
    const lost = () => delete el.dataset["ready"];
    el.addEventListener("webglcontextlost", lost);
    // turning a phone sideways swaps the cut
    const swapped = () => {
      if (painting && painting !== img.currentSrc) void start();
    };
    img.addEventListener("load", swapped);

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      view.disconnect();
      el.removeEventListener("webglcontextlost", lost);
      img.removeEventListener("load", swapped);
    };
  }, [dusk]);

  return (
    <div className="scene" data-dusk={dusk || undefined}>
      <picture>
        <source
          srcSet="/art/harshjeen-hero-phone.avif"
          type="image/avif"
          media="(max-width: 440px)"
        />
        <source srcSet="/art/harshjeen-hero-soft.avif" type="image/avif" />
        <img
          ref={image}
          src="/art/harshjeen-hero-soft.webp"
          alt={alt}
          width={1672}
          height={941}
          loading={dusk ? "lazy" : "eager"}
          fetchPriority={dusk ? "auto" : "high"}
        />
      </picture>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
