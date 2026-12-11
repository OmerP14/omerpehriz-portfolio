"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Procedural silk waves: stacked satin ribbons with micro-texture, lit from the upper right.
 * Rendered at device resolution (up to 2x) so it stays sharp on 4K screens.
 * Flows continuously by the owner's request (also under reduced motion); pauses only off-screen
 * and in hidden tabs to save battery. Without WebGL2 the poster drifts slowly instead.
 */
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Warped coordinate the ribbons stack along.
float field(vec2 p, float T, float t) {
  return p.y * 1.0 + p.x * 0.58
    + 0.30 * sin(p.x * 1.05 + T * 1.7)
    + 0.10 * sin(p.x * 2.3 - T * 1.15 + p.y * 1.1)
    + 0.04 * sin(p.y * 3.3 + T * 1.5 + p.x * 0.6)
    + 0.035 * sin(p.x * 2.4 - p.y * 1.6 + t * 0.9)
    + 0.018 * sin(p.x * 4.1 + p.y * 2.2 - t * 1.3);
}

void main() {
  float S = 1.75 / sqrt(uRes.x * uRes.y);
  vec2 p = gl_FragCoord.xy * S;
  vec2 pmax = uRes * S;
  float T = uTime * 0.15;

  float w = field(p, T, uTime);
  float N = 1.9;
  float b = w * N + 0.45 * sin(w * 2.1 + 0.6) + 0.2 * sin(w * 4.3 + 2.0);
  float id = floor(b);
  float f = fract(b);
  float aa = fwidth(b) * 1.5;

  float rnd = hash(vec2(id, 7.0));

  // Satin profile: rises from the crease into a lit crown, then a crisp edge over the shadow below.
  float body = pow(smoothstep(0.0, 1.0, f), 1.6);
  float edge = 1.0 - smoothstep(1.0 - aa - 0.012, 1.0, f);
  float crease = smoothstep(0.0, 0.22, f);
  float rim = smoothstep(0.93, 0.99, f) * edge;

  // Soft key light drifting through the upper right.
  vec2 lp = pmax * vec2(0.78, 0.86) + vec2(0.15 * sin(T * 0.9), 0.1 * cos(T * 0.7));
  float d = length((p - lp) * vec2(0.8, 1.1));
  float key = exp(-d * d * 0.75);
  float fill = 0.07 + 0.07 * exp(-length(p - pmax * vec2(0.1, 0.12)) * 1.6);

  // Micro texture: fine threads on some ribbons, pebbled leather on others.
  float px = max(uRes.x, uRes.y);
  float threads = 0.5 + 0.5 * sin(w * px * 0.55 + noise(p * 40.0) * 3.0);
  float pebble = noise(p * 260.0) * 0.6 + noise(p * 520.0) * 0.4;
  float tex = mix(threads, pebble, step(0.5, rnd));
  float texAmt = mix(0.10, 0.22, key);

  float lum = body * crease * edge;
  float ribbonGain = mix(0.55, 1.0, rnd);
  float c = 0.010 + lum * (fill + key * 0.72 * ribbonGain);
  c *= 1.0 - texAmt + texAmt * 2.0 * tex * (0.4 + 0.6 * body);
  c += rim * key * 0.22;

  // Vignette and gentle film grain against banding.
  vec2 q = gl_FragCoord.xy / uRes;
  c *= 0.55 + 0.45 * smoothstep(1.25, 0.25, length(q - vec2(0.62, 0.62)));
  c += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0 * 2.0;

  vec3 col = vec3(c) * vec3(1.0, 0.985, 0.955);
  col = pow(max(col, 0.0), vec3(0.92));
  outColor = vec4(col, 1.0);
}`;

const VERT = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

export function WaveCanvas({ poster, className, staticTime }: { poster?: boolean; className?: string; staticTime?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, preserveDrawingBuffer: staticTime !== undefined });
    if (!gl) {
      requestAnimationFrame(() => setFallback(true));
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      requestAnimationFrame(() => setFallback(true));
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");

    const still = staticTime !== undefined;
    const start = performance.now() - 40_000;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    const draw = (now: number) => {
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, staticTime ?? (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      if (!still && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const resume = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame((now) => {
      loop(now);
      setReady(true);
    });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !still) resume();
    });
    io.observe(canvas);
    const onVis = () => !document.hidden && !still && resume();
    const onResize = () => still && requestAnimationFrame(draw);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, [staticTime]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-night", className)} aria-hidden>
      {poster && (
        <picture>
          <source media="(max-aspect-ratio: 3/4)" srcSet="/images/hero/waves-mobile.webp" />
          <source media="(min-width: 2000px)" srcSet="/images/hero/waves-4k.webp" />
          <img
            src="/images/hero/waves-1920.webp"
            alt=""
            className={cn("absolute inset-0 h-full w-full object-cover", fallback && "silk-drift")}
            fetchPriority="high"
          />
        </picture>
      )}
      <canvas
        ref={ref}
        className={cn("absolute inset-0 h-full w-full transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
}
