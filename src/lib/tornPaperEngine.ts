const MAX_TEARS = 18
const TEAR_SPACING = 0.055
const TOUCH_TEAR_SPACING = 0.1
/** Franja inferior del hero: el dedo aquí hace scroll, no rasga. */
const SCROLL_BAND_RATIO = 0.26
const SCROLL_BAND_MIN = 148
const TEAR_LIFE = 2.8
const CLICK_LIFE = 4.2
const OPEN_DELAY = 0.35
const OPEN_DURATION = 1.5

const VERT = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAG = `
  precision highp float;

  varying vec2 v_uv;
  uniform sampler2D u_sky;
  uniform sampler2D u_paint;
  uniform sampler2D u_hand;
  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_open;
  uniform vec2 u_pointer;
  uniform float u_pointerActive;
  uniform vec4 u_tears[18];
  uniform int u_tearCount;
  uniform float u_handEnabled;
  uniform float u_paperAspect;
  uniform float u_underAspect;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  float softMax(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(a, b, h) + k * h * (1.0 - h);
  }

  vec2 coverUV(vec2 uv, float texAspect, float zoom, vec2 shift) {
    // object-fit: cover — multiplica (no divide) para recortar sin estirar
    float viewAspect = u_res.x / max(u_res.y, 1.0);
    float safeTex = max(texAspect, 0.01);
    vec2 scale = vec2(1.0);
    if (viewAspect > safeTex) scale.y = safeTex / viewAspect;
    else scale.x = viewAspect / safeTex;
    return (uv - 0.5) * scale / max(zoom, 0.01) + 0.5 + shift;
  }

  float tearField(vec2 p) {
    vec2 bp = p - vec2(0.0, -0.03);
    bp.x *= 1.14;
    float baseR = 0.235 * max(u_open, 0.0001);
    float n = (fbm(bp * 3.2 + 1.7) - 0.5) * 0.16;
    float field = baseR * (1.0 + n) - length(bp);

    for (int i = 0; i < 18; i++) {
      if (i >= u_tearCount) break;
      vec4 t = u_tears[i];
      float age = t.z;
      float maxLife = t.w;
      if (age <= 0.0 || maxLife <= 0.0) continue;
      float norm = clamp(age / maxLife, 0.0, 1.0);
      float grow = smoothstep(0.0, 0.07, norm);
      float fade = 1.0 - smoothstep(0.45, 1.0, norm);
      float rad = mix(0.085, 0.115, hash(t.xy * 17.0));
      if (maxLife > 3.5) rad = 0.17;
      float strength = grow * fade;
      float d = rad * strength - length(p - t.xy);
      field = softMax(field, d, 0.045);
    }

    if (u_pointerActive > 0.5) {
      float d = 0.075 - length(p - u_pointer);
      field = softMax(field, d, 0.045);
    }

    field += 0.05 * (noise(p * 13.0) - 0.5);
    field += 0.022 * (noise(p * 42.0) - 0.5);
    field += 0.006 * (noise(p * 120.0) - 0.5);
    return field;
  }

  void main() {
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = v_uv * 2.0 - 1.0;
    p.x *= aspect;

    float hole = tearField(p);

    float drift = sin(u_time * 0.052) * 0.012;
    vec2 skyShift = vec2(drift, 0.0) + u_pointer * vec2(0.006, -0.006) * u_pointerActive;
    skyShift += (vec2(fbm(p * 1.5 + u_time * 0.02), fbm(p * 1.5 + 9.0)) - 0.5) * 0.006;
    // zoom 1.0 = object-cover fiel; sin upscale artificial que baja nitidez
    vec2 skyUV = coverUV(v_uv, u_paperAspect, 1.0, skyShift);
    vec2 paintUV = coverUV(v_uv, u_underAspect, 1.0, -u_pointer * vec2(0.012, -0.012) * u_pointerActive);

    vec3 sky = texture2D(u_sky, clamp(skyUV, 0.001, 0.999)).rgb;
    vec3 paint = texture2D(u_paint, clamp(paintUV, 0.001, 0.999)).rgb;

    float coreW = mix(0.007, 0.023, noise(p * 28.0));
    float edge = smoothstep(-coreW, 0.0, hole) * (1.0 - smoothstep(0.0, coreW * 0.85, hole));
    float lip = smoothstep(0.05, 0.0, -hole) * (1.0 - smoothstep(0.0, 0.008, hole));
    sky *= 1.0 - 0.13 * clamp(lip, 0.0, 1.0);

    vec3 paperCore = vec3(0.984, 0.980, 0.965);
    paperCore *= 0.92 + 0.08 * noise(p * 90.0);

    float inside = smoothstep(0.0, 0.075, hole);
    vec3 under = paint * mix(0.42, 1.0, inside);

    float paperMask = 1.0 - smoothstep(-0.002, 0.005, hole);
    vec3 col = mix(under, sky, paperMask);
    col = mix(col, paperCore, clamp(edge * 2.2, 0.0, 1.0));

    if (u_handEnabled > 0.5) {
      vec2 holeC = vec2(0.0, -0.03);
      vec2 handC = holeC + vec2(0.045, -0.165);
      handC.y -= (1.0 - smoothstep(0.5, 1.0, u_open)) * 0.05;
      float handSize = 0.5;
      vec2 hp = (p - handC) / handSize + 0.5;
      hp.y = 1.0 - hp.y;

      if (hp.x > 0.0 && hp.x < 1.0 && hp.y > 0.0 && hp.y < 1.0 && u_open > 0.45) {
        vec4 hand = texture2D(u_hand, hp);
        float wristFade = smoothstep(0.4, 1.0, hp.x) * (1.0 - smoothstep(0.0, 0.55, hp.y));
        float appear = smoothstep(0.45, 0.75, u_open);
        hand.a *= (1.0 - wristFade * 0.9) * appear;

        vec2 shadowUV = hp + vec2(-0.028, 0.035);
        if (shadowUV.x > 0.0 && shadowUV.x < 1.0 && shadowUV.y > 0.0 && shadowUV.y < 1.0) {
          float sa = texture2D(u_hand, shadowUV).a * appear * paperMask;
          col *= 1.0 - sa * 0.42;
        }

        float shade = mix(0.62, 1.0, paperMask);
        col = mix(col, hand.rgb * shade, clamp(hand.a, 0.0, 1.0));
      }
    }

    float grain = (hash(v_uv * u_res + floor(u_time * 24.0)) - 0.5) * 0.018;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`

export type TornPaperOptions = {
  paperSrc: string
  underSrc: string
  handSrc?: string
  paperAspect?: number
  underAspect?: number
  onReady?: () => void
  onFallback?: () => void
  onFirstPointer?: () => void
  observeEl?: HTMLElement | null
}

export type TornPaperHandle = {
  destroy: () => void
}

type Tear = { x: number; y: number; born: number; life: number }

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(sh))
    gl.deleteShader(sh)
    return null
  }
  return sh
}

type LoadedTexture = { tex: WebGLTexture; aspect: number }

function loadTexture(
  gl: WebGLRenderingContext,
  url: string,
  unit: number,
): Promise<LoadedTexture> {
  return new Promise((resolve, reject) => {
    const tex = gl.createTexture()
    if (!tex) {
      reject(new Error('No texture'))
      return
    }
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      const aspect =
        img.naturalWidth > 0 && img.naturalHeight > 0
          ? img.naturalWidth / img.naturalHeight
          : 1
      resolve({ tex, aspect })
    }
    img.onerror = () => reject(new Error('Failed ' + url))
    img.src = url
  })
}

function quarticOut(t: number) {
  const x = 1 - Math.min(Math.max(t, 0), 1)
  return 1 - x * x * x * x
}

export function createTornPaper(
  canvas: HTMLCanvasElement,
  options: TornPaperOptions,
): TornPaperHandle {
  const reduced = !!(
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const gl =
    canvas.getContext('webgl', { antialias: false, alpha: false }) ||
    (canvas.getContext('experimental-webgl', {
      antialias: false,
      alpha: false,
    }) as WebGLRenderingContext | null)

  if (!gl) {
    options.onFallback?.()
    return { destroy() {} }
  }

  const vs = compile(gl, gl.VERTEX_SHADER, VERT)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) {
    options.onFallback?.()
    return { destroy() {} }
  }

  const program = gl.createProgram()
  if (!program) {
    options.onFallback?.()
    return { destroy() {} }
  }
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    options.onFallback?.()
    return { destroy() {} }
  }
  gl.useProgram(program)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  )
  const aPos = gl.getAttribLocation(program, 'a_pos')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

  const uniforms = {
    sky: gl.getUniformLocation(program, 'u_sky'),
    paint: gl.getUniformLocation(program, 'u_paint'),
    hand: gl.getUniformLocation(program, 'u_hand'),
    res: gl.getUniformLocation(program, 'u_res'),
    time: gl.getUniformLocation(program, 'u_time'),
    open: gl.getUniformLocation(program, 'u_open'),
    pointer: gl.getUniformLocation(program, 'u_pointer'),
    pointerActive: gl.getUniformLocation(program, 'u_pointerActive'),
    tearCount: gl.getUniformLocation(program, 'u_tearCount'),
    handEnabled: gl.getUniformLocation(program, 'u_handEnabled'),
    paperAspect: gl.getUniformLocation(program, 'u_paperAspect'),
    underAspect: gl.getUniformLocation(program, 'u_underAspect'),
  }

  const tearLocs: WebGLUniformLocation[] = []
  for (let i = 0; i < MAX_TEARS; i++) {
    const loc = gl.getUniformLocation(program, `u_tears[${i}]`)
    if (loc) tearLocs.push(loc)
  }

  const tears: Tear[] = []
  let pointer = { x: 0, y: 0, active: 0 }
  let lastTearPos: { x: number; y: number } | null = null
  let startTime: number | null = null
  let texturesReady = false
  let openStart: number | null = null
  let raf = 0
  let visible = true
  let destroyed = false
  let firstPointer = false
  let touchMode: 'tear' | 'scroll' | null = null

  const handEnabled = Boolean(options.handSrc)
  let paperAspect = options.paperAspect ?? 16 / 9
  let underAspect = options.underAspect ?? 4 / 5

  function toShaderPoint(clientX: number, clientY: number) {
    const rect = canvas.getBoundingClientRect()
    const u = (clientX - rect.left) / Math.max(rect.width, 1)
    const v = (clientY - rect.top) / Math.max(rect.height, 1)
    const aspect = rect.width / Math.max(rect.height, 1)
    return {
      x: (u * 2 - 1) * aspect,
      y: 1 - v * 2,
    }
  }

  function addTear(x: number, y: number, life: number) {
    tears.push({ x, y, born: performance.now() / 1000, life })
    if (tears.length > MAX_TEARS) tears.shift()
  }

  function isOverCanvas(clientX: number, clientY: number) {
    const rect = canvas.getBoundingClientRect()
    return (
      clientX >= rect.left &&
      clientX <= rect.right &&
      clientY >= rect.top &&
      clientY <= rect.bottom
    )
  }

  function inScrollBand(clientY: number) {
    const rect = canvas.getBoundingClientRect()
    const band = Math.max(SCROLL_BAND_MIN, rect.height * SCROLL_BAND_RATIO)
    return clientY > rect.bottom - band
  }

  function onPointerMove(e: PointerEvent) {
    if (e.pointerType === 'touch' && touchMode === 'scroll') {
      pointer.active = 0
      lastTearPos = null
      return
    }

    if (!isOverCanvas(e.clientX, e.clientY)) {
      pointer.active = 0
      lastTearPos = null
      return
    }

    const pt = toShaderPoint(e.clientX, e.clientY)
    pointer.x = pt.x
    pointer.y = pt.y
    pointer.active = 1

    if (!firstPointer) {
      firstPointer = true
      options.onFirstPointer?.()
    }

    if (reduced) return

    const spacing =
      e.pointerType === 'touch' ? TOUCH_TEAR_SPACING : TEAR_SPACING

    if (!lastTearPos) {
      lastTearPos = { x: pt.x, y: pt.y }
      addTear(pt.x, pt.y, TEAR_LIFE)
      return
    }
    const dx = pt.x - lastTearPos.x
    const dy = pt.y - lastTearPos.y
    if (Math.hypot(dx, dy) >= spacing) {
      lastTearPos = { x: pt.x, y: pt.y }
      addTear(pt.x, pt.y, TEAR_LIFE)
    }
  }

  function onPointerDown(e: PointerEvent) {
    if (e.pointerType === 'touch') {
      const over = isOverCanvas(e.clientX, e.clientY)
      touchMode = over && !inScrollBand(e.clientY) ? 'tear' : 'scroll'
      if (touchMode === 'scroll') return
    }
    if (reduced || !isOverCanvas(e.clientX, e.clientY)) return
    if (e.pointerType === 'touch') return
    const pt = toShaderPoint(e.clientX, e.clientY)
    addTear(pt.x, pt.y, CLICK_LIFE)
  }

  function onPointerUp() {
    touchMode = null
    pointer.active = 0
    lastTearPos = null
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerdown', onPointerDown, { passive: true })
  window.addEventListener('pointerup', onPointerUp, { passive: true })
  window.addEventListener('pointercancel', onPointerUp, { passive: true })

  function resize() {
    // DPR alto = nitidez real en pantallas Retina/HiDPI
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    const bw = Math.max(1, Math.floor(w * dpr))
    const bh = Math.max(1, Math.floor(h * dpr))
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw
      canvas.height = bh
    }
    gl!.viewport(0, 0, canvas.width, canvas.height)
  }

  function openAmount(now: number) {
    if (reduced) return 1
    if (!texturesReady || openStart == null) return 0
    const t = (now - openStart - OPEN_DELAY) / OPEN_DURATION
    if (t <= 0) return 0
    const e = quarticOut(Math.min(t, 1))
    if (t < 1) return Math.min(e * 1.06, 1.04)
    return 1
  }

  function frame(ts: number) {
    if (destroyed) return
    if (!visible) {
      raf = 0
      return
    }
    raf = requestAnimationFrame(frame)
    resize()

    const now = ts / 1000
    if (startTime == null) startTime = now
    const time = now - startTime
    const open = openAmount(now)

    for (let i = tears.length - 1; i >= 0; i--) {
      if (now - tears[i].born >= tears[i].life) tears.splice(i, 1)
    }

    gl!.useProgram(program)
    gl!.uniform1i(uniforms.sky, 0)
    gl!.uniform1i(uniforms.paint, 1)
    gl!.uniform1i(uniforms.hand, 2)
    gl!.uniform2f(uniforms.res, canvas.width, canvas.height)
    gl!.uniform1f(uniforms.time, time)
    gl!.uniform1f(uniforms.open, open)
    gl!.uniform2f(uniforms.pointer, pointer.x, pointer.y)
    gl!.uniform1f(uniforms.pointerActive, reduced ? 0 : pointer.active)
    gl!.uniform1i(uniforms.tearCount, reduced ? 0 : tears.length)
    gl!.uniform1f(uniforms.handEnabled, handEnabled ? 1 : 0)
    gl!.uniform1f(uniforms.paperAspect, paperAspect)
    gl!.uniform1f(uniforms.underAspect, underAspect)

    for (let i = 0; i < MAX_TEARS; i++) {
      if (i < tears.length && !reduced) {
        const t = tears[i]
        gl!.uniform4f(tearLocs[i], t.x, t.y, now - t.born, t.life)
      } else if (tearLocs[i]) {
        gl!.uniform4f(tearLocs[i], 0, 0, 0, 0)
      }
    }

    gl!.drawArrays(gl!.TRIANGLES, 0, 6)
  }

  function startLoop() {
    if (!raf && !destroyed) raf = requestAnimationFrame(frame)
  }

  const observeTarget = options.observeEl || canvas
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting)
      if (visible) startLoop()
    },
    { threshold: 0.01 },
  )
  io.observe(observeTarget)

  const loads = [
    loadTexture(gl, options.paperSrc, 0),
    loadTexture(gl, options.underSrc, 1),
  ]
  if (options.handSrc) loads.push(loadTexture(gl, options.handSrc, 2))
  else {
    // bind empty 1x1 for hand unit
    const tex = gl.createTexture()
    gl.activeTexture(gl.TEXTURE2)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([0, 0, 0, 0]),
    )
  }

  Promise.all(loads)
    .then((loaded) => {
      if (destroyed) return
      // Aspectos reales de cada PNG (evita estirar / pixelar mal)
      if (loaded[0]) paperAspect = loaded[0].aspect
      if (loaded[1]) underAspect = loaded[1].aspect
      texturesReady = true
      openStart = performance.now() / 1000
      options.onReady?.()
      startLoop()
    })
    .catch((err) => {
      console.error(err)
      options.onFallback?.()
    })

  const onResize = () => resize()
  window.addEventListener('resize', onResize)
  resize()

  return {
    destroy() {
      destroyed = true
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      io.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    },
  }
}
