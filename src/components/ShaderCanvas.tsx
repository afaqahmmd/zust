"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// Domain-warped fbm "liquid metal" with a mouse-driven ripple and film grain.
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime;
uniform float uScroll;
uniform float uReveal;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p * 2.0; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  vec2 m = (uMouse - 0.5 * uRes) / min(uRes.x, uRes.y);

  float t = uTime * 0.08;
  float d = length(p - m);
  p += (p - m) * 0.18 * exp(-d * 3.0) * sin(d * 18.0 - uTime * 2.5);

  vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 - t + 5.2));
  vec2 r = vec2(fbm(p * 1.8 + 4.0 * q + vec2(1.7, 9.2) + t * 1.5),
                fbm(p * 1.8 + 4.0 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.6 + 4.0 * r + uScroll * 0.6);

  vec3 ink  = vec3(0.043, 0.043, 0.039);
  vec3 deep = vec3(0.09, 0.10, 0.07);
  vec3 acid = vec3(0.83, 1.0, 0.23);
  vec3 bone = vec3(0.93, 0.91, 0.87);

  vec3 col = mix(ink, deep, smoothstep(0.2, 0.7, f));
  float bands = smoothstep(0.55, 0.9, f + length(q) * 0.25);
  col = mix(col, acid, bands * 0.85);
  col = mix(col, bone, pow(smoothstep(0.75, 1.05, f + r.x * 0.3), 3.0) * 0.6);

  // vignette + grain
  col *= 1.0 - 0.55 * pow(length(uv - 0.5) * 1.25, 2.0);
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.05;

  gl_FragColor = vec4(col * uReveal, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

export default function ShaderCanvas({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const gl = el?.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!el || !gl || gl.isContextLost()) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = {
      res: gl.getUniformLocation(prog, "uRes"),
      mouse: gl.getUniformLocation(prog, "uMouse"),
      time: gl.getUniformLocation(prog, "uTime"),
      scroll: gl.getUniformLocation(prog, "uScroll"),
      reveal: gl.getUniformLocation(prog, "uReveal"),
    };

    // Render at reduced resolution — the look is soft anyway and it keeps the GPU cool.
    const dpr = Math.min(window.devicePixelRatio, 1.5) * 0.6;
    const resize = () => {
      el.width = Math.floor(el.clientWidth * dpr);
      el.height = Math.floor(el.clientHeight * dpr);
      gl.viewport(0, 0, el.width, el.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: el.width * 0.65, y: el.height * 0.45 };
    const target = { ...mouse };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = (e.clientX - r.left) * dpr;
      target.y = (r.height - (e.clientY - r.top)) * dpr;
    };
    window.addEventListener("pointermove", onMove);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let reveal = 0;
    let raf = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = reduced ? 12 : (now - start) / 1000;
      mouse.x += (target.x - mouse.x) * 0.06;
      mouse.y += (target.y - mouse.y) * 0.06;
      reveal += (1 - reveal) * 0.02;

      gl.uniform2f(u.res, el.width, el.height);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform1f(u.time, t);
      gl.uniform1f(u.scroll, window.scrollY / window.innerHeight);
      gl.uniform1f(u.reveal, reveal);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      // Free GPU resources but keep the context alive: React Strict Mode remounts
      // this effect on the same canvas, and a lost context can't compile shaders.
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvas} className={className} aria-hidden />;
}
