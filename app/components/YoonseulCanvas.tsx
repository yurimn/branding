"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uResolution;
uniform float uMotion;
uniform float uIntensity;
uniform float uScroll;
uniform sampler2D uTouch;

varying vec2 vUv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.02;
    a *= 0.48;
  }
  return v;
}

vec2 hash2(vec2 p) {
  return vec2(hash(p), hash(p + 19.19));
}

vec3 gradient5(float t, vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4) {
  vec3 color = mix(c0, c1, smoothstep(0.00, 0.24, t));
  color = mix(color, c2, smoothstep(0.20, 0.48, t));
  color = mix(color, c3, smoothstep(0.44, 0.74, t));
  color = mix(color, c4, smoothstep(0.70, 1.00, t));
  return color;
}

float sparkleLayer(vec2 p, vec2 scale, float t, float seed) {
  vec2 q = p * scale + vec2(t * 0.12, -t * 0.05 + seed);
  vec2 cell = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 rnd = hash2(cell + seed);
  vec2 center = (rnd - 0.5) * vec2(0.78, 0.62);
  vec2 local = f - center;
  float angle = (hash(cell + seed * 2.3) - 0.5) * 0.55;
  float c = cos(angle);
  float s = sin(angle);
  vec2 r = mat2(c, -s, s, c) * local;
  float dash = exp(-(r.x * r.x * 44.0 + r.y * r.y * 780.0));
  float gate = smoothstep(0.52, 0.94, hash(cell + seed * 4.7));
  float shimmer = 0.65 + 0.35 * sin(t * (2.2 + seed) + hash(cell) * 6.283);
  return dash * gate * shimmer;
}

void main() {
  vec2 uv = vUv;
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  vec2 pointer = (uPointer - 0.5) * aspect;
  vec4 touch = texture2D(uTouch, uv);
  vec2 touchVector = (touch.rg * 2.0 - 1.0) * touch.b;

  float t = uTime * mix(0.10, 0.28, uMotion);
  float dist = length(p - pointer);
  float pointerField = exp(-dist * 11.0);

  vec2 drift = vec2(
    fbm(p * 1.35 + vec2(t * 0.56, -t * 0.18)),
    fbm(p * 1.72 + vec2(-t * 0.28, t * 0.42))
  );

  vec2 horizonWater = p;
  horizonWater.y += (drift.y - 0.5) * 0.018;
  horizonWater.x += (drift.x - 0.5) * 0.045;

  vec2 fineWater = p + (drift - 0.5) * vec2(0.14, 0.045);
  fineWater += touchVector * vec2(0.32, 0.12) * uMotion;
  fineWater += normalize(p - pointer + 0.0001) * pointerField * vec2(0.034, 0.012) * uMotion;

  float waveA = sin((horizonWater.y * 18.0 + horizonWater.x * 0.7) + t * 7.6);
  float waveB = sin((horizonWater.y * 23.0 - horizonWater.x * 0.9) + t * 5.6);
  float waveC = sin((horizonWater.y * 32.0 + horizonWater.x * 0.6) + t * 4.2);
  float waveD = sin((horizonWater.y * 58.0 + horizonWater.x * 0.35) + t * 3.8);
  float interference = (waveA + waveB + waveC + waveD * 0.55) / 3.55;
  float waveShade = interference * 0.5 + 0.5;
  float longSwell = sin(horizonWater.y * 4.8 + horizonWater.x * 0.35 + t * 1.9) * 0.5 + 0.5;
  float crest = smoothstep(0.56, 0.90, waveShade);
  float trough = smoothstep(0.58, 0.08, waveShade);
  float rippleA = sin(fineWater.y * 68.0 + fineWater.x * 5.2 + t * 4.8);
  float rippleB = sin(fineWater.y * 84.0 - fineWater.x * 4.0 + t * 4.1);
  float rippleC = sin(fineWater.y * 112.0 + fineWater.x * 2.0 + t * 3.1);
  float rippleShade = (rippleA + rippleB + rippleC * 0.5) * 0.20 + 0.5;
  float rippleCrest = smoothstep(0.66, 0.94, rippleShade);
  float rippleTrough = smoothstep(0.58, 0.16, rippleShade);

  vec2 surface = (uv - 0.5) * vec2(1.55, 1.0);
  surface += (drift - 0.5) * 0.12;
  surface += touchVector * 0.38 * uMotion;
  surface += pointerField * vec2(0.035, -0.018) * uMotion;

  float smallGlints =
    sparkleLayer(surface, vec2(6.0, 18.0), t, 1.7) * 0.70 +
    sparkleLayer(surface + vec2(0.11, -0.04), vec2(9.0, 26.0), t, 4.1) * 0.52 +
    sparkleLayer(surface + vec2(-0.07, 0.08), vec2(13.0, 36.0), t, 8.6) * 0.38;
  float fieldMask = smoothstep(0.18, 0.74, fbm(surface * 2.0 + vec2(t * 0.08, -t * 0.04)));
  float glint = smallGlints * fieldMask;
  glint += smoothstep(0.72, 0.98, interference) * 0.08 * fieldMask;
  glint *= smoothstep(0.05, 0.88, uv.y);
  glint += pow(max(0.0, 1.0 - dist * 6.0), 8.0) * 0.18 * uMotion;
  glint += touch.b * 0.54 * uMotion;
  glint *= uIntensity;

  float depth = fbm(fineWater * 2.3 + t);
  float chapter = smoothstep(0.0, 1.0, uScroll);
  vec3 daylight = gradient5(
    chapter,
    vec3(0.945, 0.982, 0.972),
    vec3(0.905, 0.978, 0.964),
    vec3(0.900, 0.950, 0.985),
    vec3(0.850, 0.885, 0.990),
    vec3(0.810, 0.845, 0.980)
  );
  vec3 seaGlass = gradient5(
    chapter,
    vec3(0.420, 0.760, 0.735),
    vec3(0.330, 0.735, 0.780),
    vec3(0.350, 0.640, 0.840),
    vec3(0.360, 0.520, 0.920),
    vec3(0.340, 0.430, 0.900)
  );
  vec3 seaDeep = gradient5(
    chapter,
    vec3(0.070, 0.310, 0.340),
    vec3(0.060, 0.285, 0.390),
    vec3(0.070, 0.230, 0.470),
    vec3(0.090, 0.145, 0.520),
    vec3(0.080, 0.100, 0.500)
  );
  vec3 sun = gradient5(
    chapter,
    vec3(1.000, 0.850, 0.470),
    vec3(1.000, 0.820, 0.500),
    vec3(0.980, 0.780, 0.580),
    vec3(0.900, 0.760, 0.820),
    vec3(0.820, 0.790, 1.000)
  );
  vec3 blueVioletMist = gradient5(
    chapter,
    vec3(0.660, 0.900, 0.870),
    vec3(0.620, 0.850, 0.930),
    vec3(0.610, 0.740, 0.980),
    vec3(0.560, 0.620, 0.980),
    vec3(0.500, 0.540, 0.960)
  );
  vec3 coral = vec3(0.910, 0.525, 0.451);

  vec3 color = mix(daylight, seaGlass, depth * 0.68 + waveShade * 0.16);
  color = mix(color, seaDeep, smoothstep(0.20, 1.18, length(p)) * (0.18 + chapter * 0.1));
  color = mix(color, blueVioletMist, chapter * smoothstep(0.15, 0.95, uv.y) * 0.16);
  color -= seaDeep * (1.0 - waveShade) * 0.18;
  color -= seaDeep * trough * 0.08;
  color -= seaDeep * rippleTrough * 0.06;
  color += seaGlass * longSwell * 0.10;
  color += seaGlass * crest * 0.07;
  color += seaGlass * rippleCrest * 0.17;
  color += sun * glint * 1.65;
  color += coral * pointerField * 0.010 * uMotion;

  float glow = exp(-length((p - vec2(0.34, 0.08)) * vec2(1.1, 1.8)) * 3.0);
  color += vec3(1.0, 0.86, 0.48) * glow * 0.11 * uIntensity;

  float vignette = smoothstep(1.02, 0.08, length(p));
  vec3 edgeTint = gradient5(
    chapter,
    vec3(0.900, 0.955, 0.945),
    vec3(0.870, 0.940, 0.960),
    vec3(0.845, 0.900, 0.975),
    vec3(0.800, 0.835, 0.965),
    vec3(0.765, 0.790, 0.950)
  );
  color = mix(edgeTint, color, vignette);

  gl_FragColor = vec4(color, 1.0);
}
`;

type TouchPoint = {
  x: number;
  y: number;
  age: number;
  force: number;
  vx: number;
  vy: number;
};

class TouchTexture {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private points: TouchPoint[] = [];
  private last: { x: number; y: number } | null = null;
  private maxAge = 74;
  private radius: number;
  readonly texture: THREE.CanvasTexture;

  constructor(size = 256) {
    this.canvas = document.createElement("canvas");
    this.canvas.width = size;
    this.canvas.height = size;
    this.radius = size * 0.058;

    const ctx = this.canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Could not create touch texture canvas context.");
    }

    this.ctx = ctx;
    this.clear();
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.wrapS = THREE.ClampToEdgeWrapping;
    this.texture.wrapT = THREE.ClampToEdgeWrapping;
  }

  addPoint(point: { x: number; y: number }) {
    let vx = 0;
    let vy = 0;
    let force = 0.42;

    if (this.last) {
      const dx = point.x - this.last.x;
      const dy = point.y - this.last.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 0.0001) {
        vx = dx / distance;
        vy = dy / distance;
        force = Math.min(distance * 28, 1);
      }
    }

    this.last = { x: point.x, y: point.y };
    this.points.push({ x: point.x, y: point.y, age: 0, force, vx, vy });

    if (this.points.length > 130) {
      this.points.shift();
    }
  }

  update() {
    this.clear();

    this.points = this.points
      .map((point) => {
        const life = 1 - point.age / this.maxAge;
        const drift = point.force * life * 0.0046;

        return {
          ...point,
          x: point.x + point.vx * drift,
          y: point.y + point.vy * drift,
          age: point.age + 1,
        };
      })
      .filter((point) => point.age <= this.maxAge);

    for (const point of this.points) {
      this.drawPoint(point);
    }

    this.texture.needsUpdate = true;
  }

  private clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private drawPoint(point: TouchPoint) {
    const ageProgress = point.age / this.maxAge;
    const fadeIn = Math.sin(Math.min(ageProgress / 0.28, 1) * Math.PI * 0.5);
    const fadeOut = Math.pow(Math.max(1 - ageProgress, 0), 1.7);
    const intensity = fadeIn * fadeOut * point.force;

    const x = point.x * this.canvas.width;
    const y = point.y * this.canvas.height;
    const red = Math.round(((point.vx + 1) / 2) * 255);
    const green = Math.round(((point.vy + 1) / 2) * 255);
    const blue = Math.round(intensity * 255);
    const offset = this.canvas.width * 4;

    this.ctx.save();
    this.ctx.shadowOffsetX = offset;
    this.ctx.shadowOffsetY = offset;
    this.ctx.shadowBlur = this.radius * 1.35;
    this.ctx.shadowColor = `rgba(${red}, ${green}, ${blue}, ${0.48 * intensity})`;
    this.ctx.beginPath();
    this.ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, 1)`;
    this.ctx.ellipse(
      x - offset,
      y - offset,
      this.radius * 1.9,
      this.radius * 0.62,
      Math.atan2(point.vy, point.vx),
      0,
      Math.PI * 2,
    );
    this.ctx.fill();
    this.ctx.restore();
  }
}

function ShimmerPlane({
  reducedMotion,
  intensity,
}: {
  reducedMotion: boolean;
  intensity: number;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef(new THREE.Vector2(0.58, 0.46));
  const targetPointer = useRef(new THREE.Vector2(0.58, 0.46));
  const scrollProgress = useRef(0);
  const touchTextureRef = useRef<TouchTexture | null>(null);
  const fallbackTouchTexture = useMemo<THREE.Texture>(() => {
    const data = new Uint8Array([128, 128, 0, 255]);
    const texture = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
    texture.needsUpdate = true;
    return texture;
  }, []);
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.58, 0.46) },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uMotion: { value: reducedMotion ? 0 : 1 },
      uIntensity: { value: intensity },
      uScroll: { value: 0 },
      uTouch: { value: fallbackTouchTexture },
    }),
    [fallbackTouchTexture, intensity, reducedMotion],
  );

  useEffect(() => {
    uniforms.uResolution.value.set(size.width, size.height);
  }, [size.height, size.width, uniforms]);

  useEffect(() => {
    touchTextureRef.current = new TouchTexture();
    uniforms.uTouch.value = touchTextureRef.current.texture;

    return () => {
      touchTextureRef.current?.texture.dispose();
      touchTextureRef.current = null;
    };
  }, [uniforms]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const normalizedPoint = {
        x: event.clientX / window.innerWidth,
        y: event.clientY / window.innerHeight,
      };

      targetPointer.current.set(
        normalizedPoint.x,
        1 - event.clientY / window.innerHeight,
      );

      if (!reducedMotion) {
        touchTextureRef.current?.addPoint(normalizedPoint);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reducedMotion]);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      scrollProgress.current = Math.min(
        Math.max(window.scrollY / maxScroll, 0),
        1,
      );
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useFrame((state) => {
    const material = materialRef.current;
    if (!material) return;

    pointer.current.lerp(targetPointer.current, reducedMotion ? 0.02 : 0.055);
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uPointer.value.copy(pointer.current);
    material.uniforms.uMotion.value = reducedMotion ? 0 : 1;
    material.uniforms.uIntensity.value = intensity;
    material.uniforms.uScroll.value = THREE.MathUtils.lerp(
      material.uniforms.uScroll.value,
      scrollProgress.current,
      0.06,
    );
    touchTextureRef.current?.update();
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

export function YoonseulCanvas({
  variant = "hero",
}: {
  variant?: "hero" | "ambient" | "page";
}) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const intensity = variant === "page" ? 1.65 : variant === "hero" ? 1.5 : 0.6;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);

    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  return (
    <div
      className="bg-canvas fixed inset-0 z-[var(--z-background)]"
      aria-hidden="true"
    >
      <Canvas
        gl={{
          antialias: true,
          alpha: false,
          preserveDrawingBuffer: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.5]}
      >
        <ShimmerPlane reducedMotion={reducedMotion} intensity={intensity} />
      </Canvas>
      <div className="bg-canvas/70 pointer-events-none absolute inset-0 hidden backdrop-saturate-[0.72] dark:block" />
    </div>
  );
}
