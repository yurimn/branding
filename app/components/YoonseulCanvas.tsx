"use client";

import { useEffect, useRef } from "react";
import { mountOceanFallback } from "./oceanFallback";
import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector4,
  WebGLRenderer,
} from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Procedural surface normals and traveling waves. No images or remote assets.
const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uDark;
  uniform float uScroll;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform vec4 uRipples[12];

  vec3 surface(vec2 p) {
    vec2 world = p;
    p *= vec2(1.25, 3.8);
    float height = 0.0;
    vec2 slope = vec2(0.0);
    float amplitude = 0.16;
    float frequency = 1.7;
    float angle = 0.4;
    for (int i = 0; i < 7; i++) {
      vec2 direction = vec2(cos(angle), sin(angle));
      float phase = dot(p, direction) * frequency + uTime * (0.36 + float(i) * 0.085);
      float wave = sin(phase);
      height += wave * amplitude;
      slope += direction * cos(phase) * amplitude * frequency;
      p += direction * wave * 0.16;
      amplitude *= 0.57;
      frequency *= 1.63;
      angle += 2.39996;
    }
    // Each pointer sample emits a dispersing wave; old waves fade naturally.
    for (int i = 0; i < 12; i++) {
      vec4 ripple = uRipples[i];
      float age = uTime - ripple.z;
      vec2 delta = world - ripple.xy;
      float distanceToCenter = length(delta);
      float front = distanceToCenter - age * 1.45;
      float envelope = exp(-front * front * 3.0) * exp(-age * 0.95);
      float phase = 14.0 * front;
      float strength = ripple.w * envelope;
      height += sin(phase) * strength * 0.035;
      slope += delta / max(distanceToCenter, 0.01) * cos(phase) * strength * 0.55;
    }
    return vec3(slope, height);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / uResolution.y;
    vec2 p = vec2(uv.x * aspect, uv.y) * 7.0;
    vec3 water = surface(p);
    vec3 normal = normalize(vec3(-water.x * 0.7, -water.y * 0.7, 1.0));
    vec2 lightPosition = vec2(0.74, 0.78) + (uPointer - 0.5) * 0.075;
    vec2 toLight = (uv - lightPosition) * vec2(aspect * 0.55, 0.65);
    vec3 halfVector = normalize(vec3(-toLight.x, -toLight.y, 1.1));
    float specular = pow(max(dot(normal, halfVector), 0.0), 185.0);
    float softLight = pow(max(dot(normal, halfVector), 0.0), 9.0);
    float reflection = exp(-pow((uv.x - lightPosition.x) * 4.0, 2.0));
    float depth = clamp(0.35 + water.z * 1.5 + (1.0 - uv.y) * 0.3, 0.0, 1.0);

    vec3 shallow = mix(vec3(0.52, 0.77, 0.77), vec3(0.055, 0.16, 0.19), uDark);
    vec3 deep = mix(vec3(0.20, 0.51, 0.57), vec3(0.018, 0.055, 0.080), uDark);
    vec3 color = mix(shallow, deep, depth);
    color += softLight * mix(vec3(0.12, 0.15, 0.13), vec3(0.035, 0.085, 0.095), uDark);
    color += specular * reflection * mix(vec3(0.64, 0.62, 0.52), vec3(0.23, 0.38, 0.41), uDark);

    // A quiet reading area on the left; the water opens up on the right.
    vec3 paper = mix(vec3(0.973, 0.980, 0.976), vec3(0.063, 0.094, 0.090), uDark);
    float reveal = smoothstep(0.2, 0.96, uv.x) * 0.84;
    reveal *= mix(0.72, 1.0, smoothstep(0.1, 0.85, uv.y));
    // Keep the narrow viewport atmospheric without sacrificing text contrast.
    reveal *= mix(0.53, 1.0, smoothstep(0.6, 1.4, aspect));
    reveal *= mix(1.0, 0.32, uScroll);
    color = mix(paper, color, reveal);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function YoonseulCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const canvas = document.createElement("canvas");
    const options = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power" as const,
    };
    // Check support before creating a renderer, including restricted/disabled GPUs.
    let context: WebGL2RenderingContext | null;
    try {
      context = canvas.getContext(
        "webgl2",
        options,
      ) as WebGL2RenderingContext | null;
    } catch {
      host.dataset.renderer = "2d-context-error";
      return mountOceanFallback(host);
    }
    if (!context) {
      host.dataset.renderer = "2d-webgl-unavailable";
      return mountOceanFallback(host);
    }
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, context, ...options });
    } catch {
      host.dataset.renderer = "2d-renderer-error";
      return mountOceanFallback(host);
    }
    host.dataset.renderer = "webgl";
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const isDark = () =>
      document.documentElement.classList.contains("dark") ||
      (!document.documentElement.classList.contains("light") && scheme.matches);
    let targetDark = Number(isDark());
    const ripples = Array.from(
      { length: 12 },
      () => new Vector4(0, 0, -100, 0),
    );
    const uniforms = {
      uTime: { value: 0 },
      uDark: { value: targetDark },
      uScroll: { value: 0 },
      uResolution: { value: new Vector2(1, 1) },
      uPointer: { value: new Vector2(0.5, 0.5) },
      uRipples: { value: ripples },
    };
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });
    const geometry = new PlaneGeometry(2, 2);
    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    scene.add(new Mesh(geometry, material));
    host.append(canvas);
    let frame = 0;
    let lastFrame = 0;
    let lost = false;
    let stopFallback: (() => void) | undefined;
    let disposed = false;
    let rippleIndex = 0;
    let lastRipple = -1;
    let previousPointer: Vector2 | null = null;
    const pointer = new Vector2(0.5, 0.5);
    let width = 1;
    let height = 1;
    let targetScroll = 0;

    function render(now: number) {
      frame = 0;
      if (disposed || lost || document.hidden) return;
      // 30 fps is sufficient for slow water, and avoids a full GPU workload at 120 Hz.
      if (!motion.matches && now - lastFrame < 32) {
        frame = requestAnimationFrame(render);
        return;
      }
      const delta = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      if (!motion.matches) uniforms.uTime.value += delta;
      const ease = motion.matches ? 1 : 1 - Math.exp(-delta * 5);
      uniforms.uDark.value += (targetDark - uniforms.uDark.value) * ease;
      uniforms.uScroll.value += (targetScroll - uniforms.uScroll.value) * ease;
      uniforms.uPointer.value.lerp(pointer, ease);
      renderer.render(scene, camera);
      host!.dataset.ready = "true";
      const settled =
        targetScroll >= 1 &&
        Math.abs(uniforms.uScroll.value - targetScroll) < 0.002 &&
        Math.abs(uniforms.uDark.value - targetDark) < 0.002;
      if (!motion.matches && !settled) frame = requestAnimationFrame(render);
    }
    function requestRender() {
      if (!frame && !document.hidden && !lost && !disposed)
        frame = requestAnimationFrame(render);
    }
    function resize() {
      width = host!.clientWidth;
      height = host!.clientHeight;
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, width < 700 ? 1.25 : 1.5),
      );
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
      scroll();
      requestRender();
    }
    function scroll() {
      targetScroll = Math.min(
        1,
        window.scrollY / Math.max(window.innerHeight * 0.85, 1),
      );
      requestRender();
    }
    function move(event: PointerEvent) {
      if (motion.matches || targetScroll >= 1 || event.pointerType === "touch")
        return;
      pointer.set(event.clientX / width, 1 - event.clientY / height);
      const current = new Vector2(
        ((pointer.x * width) / height) * 7,
        pointer.y * 7,
      );
      if (previousPointer && uniforms.uTime.value - lastRipple > 0.065) {
        const distance = current.distanceTo(previousPointer);
        if (distance > 0.015) {
          ripples[rippleIndex].set(
            current.x,
            current.y,
            uniforms.uTime.value,
            Math.min(1, 0.25 + distance * 0.8),
          );
          rippleIndex = (rippleIndex + 1) % ripples.length;
          lastRipple = uniforms.uTime.value;
        }
      }
      previousPointer = current;
    }
    function theme() {
      targetDark = Number(isDark());
      requestRender();
    }
    function visibility() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = performance.now();
      requestRender();
    }
    function changeMotion() {
      ripples.forEach((ripple) => {
        ripple.w = 0;
      });
      previousPointer = null;
      visibility();
    }
    function contextLost(event: Event) {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(frame);
      frame = 0;
      delete host!.dataset.ready;
      host!.dataset.renderer = "2d-context-lost";
      stopFallback ??= mountOceanFallback(host!);
    }
    function contextRestored() {
      stopFallback?.();
      stopFallback = undefined;
      host!.dataset.renderer = "webgl";
      lost = false;
      resize();
    }
    const themeObserver = new MutationObserver(theme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    motion.addEventListener("change", changeMotion);
    scheme.addEventListener("change", theme);
    canvas.addEventListener("webglcontextlost", contextLost);
    canvas.addEventListener("webglcontextrestored", contextRestored);
    resize();
    return () => {
      disposed = true;
      stopFallback?.();
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", changeMotion);
      scheme.removeEventListener("change", theme);
      canvas.removeEventListener("webglcontextlost", contextLost);
      canvas.removeEventListener("webglcontextrestored", contextRestored);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      delete host.dataset.ready;
    };
  }, []);

  return <div ref={hostRef} className="yoonseul-ocean" aria-hidden="true" />;
}
