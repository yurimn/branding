/** Canvas 2D water for browsers that cannot create a WebGL2 context. */
export function mountOceanFallback(host: HTMLDivElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return () => {};
  const ctx = context;
  canvas.dataset.fallback = "true";
  host.append(canvas);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const scheme = matchMedia("(prefers-color-scheme: dark)");
  const buffer = document.createElement("canvas");
  const bufferContext = buffer.getContext("2d", { alpha: false })!;
  let pixels: ImageData;
  let previousSurface: Uint8ClampedArray;
  let nextSurface: Uint8ClampedArray;
  let initialized = false;
  let dirty = true;
  let sampleStart = 0;
  const sampleDuration = 1 / 6;
  let width = 1;
  let height = 1;
  let frame = 0;
  let previousFrame = 0;
  let time = 0;
  let targetDark = 0;
  let scrollAmount = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let lastRipple = -1;
  const ripples: { x: number; y: number; born: number }[] = [];
  const directions = Array.from({ length: 7 }, (_, i) => ({
    x: Math.cos(0.4 + i * 2.39996),
    y: Math.sin(0.4 + i * 2.39996),
    amplitude: 0.16 * 0.57 ** i,
    frequency: 1.7 * 1.63 ** i,
    speed: 0.36 + i * 0.085,
  }));
  const smoothstep = (a: number, b: number, value: number) => {
    const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  // Expensive lighting is sampled sparsely; presentation interpolates every frame.
  function computeSurface(time: number, data: Uint8ClampedArray) {
    const dark = targetDark;
    while (ripples.length && time - ripples[0].born > 3.5) ripples.shift();
    const aspect = width / height;
    const lightX = 0.74 + (pointerX - 0.5) * 0.075;
    const lightY = 0.78 + (pointerY - 0.5) * 0.075;
    const shallow = [
      mix(0.52, 0.055, dark),
      mix(0.77, 0.16, dark),
      mix(0.77, 0.19, dark),
    ];
    const deep = [
      mix(0.2, 0.018, dark),
      mix(0.51, 0.055, dark),
      mix(0.57, 0.08, dark),
    ];
    const paper = [
      mix(0.973, 0.063, dark),
      mix(0.98, 0.094, dark),
      mix(0.976, 0.09, dark),
    ];
    const soft = [
      mix(0.12, 0.035, dark),
      mix(0.15, 0.085, dark),
      mix(0.13, 0.095, dark),
    ];
    const glint = [
      mix(0.64, 0.23, dark),
      mix(0.62, 0.38, dark),
      mix(0.52, 0.41, dark),
    ];
    const mobile = mix(0.53, 1, smoothstep(0.6, 1.4, aspect));
    for (let y = 0; y < buffer.height; y++) {
      const v = 1 - y / buffer.height;
      for (let x = 0; x < buffer.width; x++) {
        const u = x / buffer.width;
        const worldX = u * aspect * 7;
        const worldY = v * 7;
        let px = worldX * 1.25;
        let py = worldY * 3.8;
        let slopeX = 0,
          slopeY = 0,
          elevation = 0;
        for (const wave of directions) {
          const phase =
            (px * wave.x + py * wave.y) * wave.frequency + time * wave.speed;
          const sine = Math.sin(phase);
          const slope = Math.cos(phase) * wave.amplitude * wave.frequency;
          elevation += sine * wave.amplitude;
          slopeX += wave.x * slope;
          slopeY += wave.y * slope;
          px += wave.x * sine * 0.16;
          py += wave.y * sine * 0.16;
        }
        for (const ripple of ripples) {
          const age = time - ripple.born;
          const dx = worldX - ripple.x,
            dy = worldY - ripple.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const front = distance - age * 1.45;
          const strength = Math.exp(-front * front * 3 - age * 0.95);
          const slope =
            (Math.cos(14 * front) * strength * 0.42) / Math.max(distance, 0.01);
          slopeX += dx * slope;
          slopeY += dy * slope;
          elevation += Math.sin(14 * front) * strength * 0.025;
        }
        const nx = -slopeX * 0.7,
          ny = -slopeY * 0.7;
        const hx = -(u - lightX) * aspect * 0.55,
          hy = -(v - lightY) * 0.65;
        const dot = Math.max(
          0,
          (nx * hx + ny * hy + 1.1) /
            Math.sqrt((nx * nx + ny * ny + 1) * (hx * hx + hy * hy + 1.21)),
        );
        const spec = dot ** 185 * Math.exp(-(((u - lightX) * 4) ** 2));
        const diffuse = dot ** 9;
        const depth = Math.max(
          0,
          Math.min(1, 0.35 + elevation * 1.5 + (1 - v) * 0.3),
        );
        const reveal =
          smoothstep(0.2, 0.96, u) *
          0.84 *
          mix(0.72, 1, smoothstep(0.1, 0.85, v)) *
          mobile *
          mix(1, 0.32, scrollAmount);
        const offset = (y * buffer.width + x) * 4;
        for (let c = 0; c < 3; c++)
          data[offset + c] = Math.round(
            Math.max(
              0,
              Math.min(
                1,
                mix(
                  paper[c],
                  mix(shallow[c], deep[c], depth) +
                    diffuse * soft[c] +
                    spec * glint[c],
                  reveal,
                ),
              ),
            ) * 255,
          );
        data[offset + 3] = 255;
      }
    }
  }
  function draw(now: number) {
    frame = 0;
    if (document.hidden) return;
    const delta = previousFrame
      ? Math.min((now - previousFrame) / 1000, 0.05)
      : 0;
    previousFrame = now;
    if (!motion.matches) time += delta;
    const moving = !motion.matches && scrollAmount < 1;

    if (!initialized) {
      computeSurface(time, pixels.data);
      previousSurface.set(pixels.data);
      nextSurface.set(pixels.data);
      initialized = true;
    }
    if (dirty || (moving && time - sampleStart >= sampleDuration)) {
      // Start from the last visible image when theme, scroll or size changes.
      previousSurface.set(dirty ? pixels.data : nextSurface);
      computeSurface(time + (motion.matches ? 0 : sampleDuration), nextSurface);
      sampleStart = time;
      dirty = false;
    }
    const blend = motion.matches
      ? 1
      : Math.min(1, (time - sampleStart) / sampleDuration);
    const data = pixels.data;
    for (let i = 0; i < data.length; i += 4) {
      data[i] =
        previousSurface[i] + (nextSurface[i] - previousSurface[i]) * blend;
      data[i + 1] =
        previousSurface[i + 1] +
        (nextSurface[i + 1] - previousSurface[i + 1]) * blend;
      data[i + 2] =
        previousSurface[i + 2] +
        (nextSurface[i + 2] - previousSurface[i + 2]) * blend;
      data[i + 3] = 255;
    }
    bufferContext.putImageData(pixels, 0, 0);
    ctx.drawImage(buffer, 0, 0, canvas.width, canvas.height);
    if (moving || (!motion.matches && blend < 1))
      frame = requestAnimationFrame(draw);
  }
  function requestDraw() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function resize() {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    // Bound CPU work independently of a Retina/ultrawide display's physical pixels.
    buffer.width = Math.max(
      1,
      Math.min(300, Math.round((120 * width) / height)),
    );
    buffer.height = Math.max(1, Math.round((buffer.width * height) / width));
    pixels = bufferContext.createImageData(buffer.width, buffer.height);
    previousSurface = new Uint8ClampedArray(pixels.data.length);
    nextSurface = new Uint8ClampedArray(pixels.data.length);
    initialized = false;
    dirty = true;
    // Source detail is small; a full Retina output surface adds cost without detail.
    canvas.width = Math.min(width, 960);
    canvas.height = Math.max(1, Math.round((canvas.width * height) / width));
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    scroll();
    requestDraw();
  }
  function theme() {
    targetDark = Number(
      document.documentElement.classList.contains("dark") ||
        (!document.documentElement.classList.contains("light") &&
          scheme.matches),
    );
    dirty = true;
    requestDraw();
  }
  function scroll() {
    scrollAmount = Math.min(1, scrollY / Math.max(innerHeight * 0.85, 1));
    dirty = true;
    requestDraw();
  }
  function move(event: PointerEvent) {
    if (motion.matches || scrollAmount >= 1 || event.pointerType === "touch")
      return;
    pointerX = event.clientX / width;
    pointerY = 1 - event.clientY / height;
    if (time - lastRipple > 0.12) {
      ripples.push({
        x: ((pointerX * width) / height) * 7,
        y: pointerY * 7,
        born: time,
      });
      if (ripples.length > 8) ripples.shift();
      lastRipple = time;
    }
  }
  function resume() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousFrame = performance.now();
    requestDraw();
  }
  function changeMotion() {
    ripples.length = 0;
    dirty = true;
    resume();
  }
  const resizeObserver = new ResizeObserver(resize);
  const themeObserver = new MutationObserver(theme);
  resizeObserver.observe(host);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("scroll", scroll, { passive: true });
  document.addEventListener("visibilitychange", resume);
  motion.addEventListener("change", changeMotion);
  scheme.addEventListener("change", theme);
  theme();
  resize();
  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    themeObserver.disconnect();
    window.removeEventListener("pointermove", move);
    window.removeEventListener("scroll", scroll);
    document.removeEventListener("visibilitychange", resume);
    motion.removeEventListener("change", changeMotion);
    scheme.removeEventListener("change", theme);
    canvas.remove();
  };
}
