const vertexSource = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

// Layers of soft noise that drift upwards. Blue on the left, purple on the right, like the energy line.
const fragmentSource = `
precision mediump float;
uniform vec2 size;
uniform float time;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float smoke(vec2 p) {
  float value = 0.0, strength = 0.5;
  for (int i = 0; i < 4; i++) {
    value += strength * noise(p);
    p = p * 2.03 + 17.0;
    strength *= 0.5;
  }
  return value;
}
void main() {
  vec2 uv = gl_FragCoord.xy / size;
  vec2 p = vec2(uv.x * size.x / size.y, uv.y) * 2.4;
  float bend = smoke(p + vec2(time * 0.05, -time * 0.04));
  float density = smoke(p + bend * 1.6 + vec2(0.0, -time * 0.09));
  density = smoothstep(0.38, 0.95, density) * (1.0 - uv.y * 0.75);
  vec3 color = mix(vec3(0.31, 0.64, 0.78), vec3(0.56, 0.48, 0.94), smoothstep(0.2, 0.9, uv.x));
  float alpha = density * 0.55;
  gl_FragColor = vec4(color * alpha, alpha);
}`;

export type SmokeRenderer = {
  resize: () => void;
  draw: (seconds: number) => void;
  dispose: () => void;
};

/** Smoke is soft, so a small picture that the browser stretches looks the same and costs far less. */
const RESOLUTION = 0.25;

/** Prepares the smoke, or returns null when the browser cannot draw it. The still smoke then stays visible. */
export function createSmokeRenderer(canvas: HTMLCanvasElement): SmokeRenderer | null {
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const sizeUniform = gl.getUniformLocation(program, "size");
  const timeUniform = gl.getUniformLocation(program, "time");

  return {
    resize() {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * RESOLUTION));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * RESOLUTION));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(sizeUniform, canvas.width, canvas.height);
    },
    draw(seconds) {
      gl.uniform1f(timeUniform, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
