"use client";

import { useEffect, useRef } from "react";

const vertexSource = `
  attribute vec2 a_point;
  uniform float u_time;
  void main() {
    float x = a_point.x;
    float lane = a_point.y;
    float center = .53 + .145 * sin(x * 5.8 - u_time * .35 + .7)
      + .085 * sin(x * 10.1 + u_time * .23 + 1.4);
    float spread = .105 + .19 * pow(sin(x * 2.45 + .2), 2.0);
    float y = center + lane * spread + .045 * sin(x * 8.0 + lane * 2.0 + u_time * .2);
    gl_Position = vec4(x * 2.0 - 1.0, y * 2.0 - 1.0, 0.0, 1.0);
  }
`;
const fragmentSource = `
  precision mediump float;
  void main() { gl_FragColor = vec4(.43, .49, .54, .70); }
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

const strands = 27;
const samples = 161;

function StaticWave() {
  const paths = Array.from({ length: strands }, (_, index) => {
    const lane = index / (strands - 1) * 2 - 1;
    return Array.from({ length: 81 }, (_, step) => {
      const x = step / 80;
      const center = .53 + .145 * Math.sin(x * 5.8 - .28 + .7) + .085 * Math.sin(x * 10.1 + .184 + 1.4);
      const spread = .105 + .19 * Math.sin(x * 2.45 + .2) ** 2;
      const y = center + lane * spread + .045 * Math.sin(x * 8 + lane * 2 + .16);
      return `${step === 0 ? "M" : "L"}${(x * 1000).toFixed(1)} ${((1 - y) * 500).toFixed(1)}`;
    }).join(" ");
  });
  return (
    <svg viewBox="0 0 1000 500" preserveAspectRatio="none" className="hero-wave-fallback">
      {paths.map(path => <path key={path} d={path} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}

export default function HeroWave({ animated }: { animated: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !animated) return;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    if (!gl) return;
    const context = gl;
    const vertex = compile(context, context.VERTEX_SHADER, vertexSource);
    const fragment = compile(context, context.FRAGMENT_SHADER, fragmentSource);
    const program = context.createProgram();
    const buffer = context.createBuffer();
    const release = () => {
      if (vertex) context.deleteShader(vertex);
      if (fragment) context.deleteShader(fragment);
      if (program) context.deleteProgram(program);
      if (buffer) context.deleteBuffer(buffer);
    };
    if (!vertex || !fragment || !program || !buffer) {
      release();
      return;
    }
    context.attachShader(program, vertex);
    context.attachShader(program, fragment);
    context.linkProgram(program);
    if (!context.getProgramParameter(program, context.LINK_STATUS)) {
      release();
      return;
    }

    const points = new Float32Array(strands * samples * 2);
    for (let lane = 0; lane < strands; lane++) {
      for (let point = 0; point < samples; point++) {
        const offset = (lane * samples + point) * 2;
        points[offset] = point / (samples - 1);
        points[offset + 1] = lane / (strands - 1) * 2 - 1;
      }
    }
    context.useProgram(program);
    context.bindBuffer(context.ARRAY_BUFFER, buffer);
    context.bufferData(context.ARRAY_BUFFER, points, context.STATIC_DRAW);
    const attribute = context.getAttribLocation(program, "a_point");
    context.enableVertexAttribArray(attribute);
    context.vertexAttribPointer(attribute, 2, context.FLOAT, false, 0, 0);
    const timeUniform = context.getUniformLocation(program, "u_time");
    let frame = 0;
    let last = 0;
    let elapsed = .8;
    let intersecting = false;
    let lost = false;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };
    const draw = (timestamp: number) => {
      if (!last || timestamp - last >= 1000 / 30) {
        elapsed += last ? Math.min((timestamp - last) / 1000, .1) : 0;
        last = timestamp;
        context.clearColor(0, 0, 0, 0);
        context.clear(context.COLOR_BUFFER_BIT);
        context.uniform1f(timeUniform, elapsed);
        for (let lane = 0; lane < strands; lane++) context.drawArrays(context.LINE_STRIP, lane * samples, samples);
        canvas.dataset.rendering = "true";
      }
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      if (!intersecting || document.hidden || lost) stop();
      else if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.25, 1440 / Math.max(canvas.clientWidth, 1), 900 / Math.max(canvas.clientHeight, 1));
      const width = Math.max(1, Math.round(canvas.clientWidth * scale));
      const height = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      context.viewport(0, 0, canvas.width, canvas.height);
    };
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      sync();
    });
    const resizeObserver = new ResizeObserver(resize);
    const contextLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      stop();
      delete canvas.dataset.rendering;
    };
    resize();
    observer.observe(canvas);
    resizeObserver.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", contextLost);
    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", contextLost);
      delete canvas.dataset.rendering;
      release();
    };
  }, [animated]);

  return (
    <div className="hero-wave" aria-hidden="true">
      <canvas ref={canvasRef} />
      <StaticWave />
    </div>
  );
}
