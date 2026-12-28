// "A clay desk with an ultrawide monitor running animated code, a keyboard,
// a mouse and a steaming mug, beside a home-lab rack, on a lavender mat."
// Scene module for the claymation kit (https://github.com/fournarin/claymation,
// MIT License, Copyright (c) 2026 Narinthon Yangngam).
// It needs no imports: the stage hands it three.js and the kit.

export const meta = {
  seconds: 4,
  fps: 12,
  loop: true,
  still: 1.2,
  light: 'studio',
  set: { backdrop: 0xeef0fa, size: 6 },
  lens: { focus: 0.5, band: 0.34, blur: 1.6, vignette: 0, grain: 0.02 },
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function build({ THREE, kit, scene, camera, aspect }: any) {
  const { sd, piece } = kit
  // Framing leaves clear margin on every side so the set floats inside the
  // section instead of touching the canvas edges.
  const fit = (a: number) =>
    kit.frame(camera, a, { target: [0, 0.9, 0], dir: [0.22, 0.52, 1], width: 5.15, height: 3.3, fov: 30 })
  fit(aspect)

  const INK = 0x232a4d
  const INDIGO = 0x4a5fc0
  const LAVENDER = 0xdde2f6
  const TEAL = 0x2fb3a6
  const AMBER = 0xd9a05f
  const GOLD = 0xe8b84b
  const CREAM = 0xf4e9d6
  const VIOLET = 0x8a82cd

  // Lavender mat the whole set sits on, so it floats on the page colour.
  const mat = piece(sd.cylinder(0, 0.05, 0, 2.05, 0.06, 0.05), [-2.2, -0.05, -2.2, 2.2, 0.2, 2.2], LAVENDER, {
    seed: 11,
    detail: 26,
    lumps: 0.6,
  })
  mat.scale.z = 0.72
  scene.add(mat)

  // Desk: warm slab top on two indigo legs.
  const deskTop = piece(sd.box(0, 0, 0, 1.3, 0.09, 0.58, 0.07), [-1.45, -0.16, -0.7, 1.45, 0.16, 0.7], AMBER, { seed: 12 })
  deskTop.position.set(-0.3, 0.82, -0.2)
  scene.add(deskTop)
  for (const x of [-1.42, 0.82]) {
    const leg = piece(sd.box(0, 0, 0, 0.1, 0.4, 0.46, 0.06), [-0.2, -0.48, -0.56, 0.2, 0.48, 0.56], INK, { seed: 13 })
    leg.position.set(x, 0.4, -0.2)
    scene.add(leg)
  }

  // Ultrawide monitor with a busy little desktop on it: a title bar, code
  // lines that type and scroll, a blinking cursor, and a side window with
  // a bar chart that bounces along.
  const monitor = new THREE.Group()
  const shell = piece(sd.box(0, 0, 0, 1.08, 0.54, 0.08, 0.07), [-1.2, -0.66, -0.16, 1.2, 0.66, 0.16], INK, { seed: 14 })
  const screen = piece(sd.box(0, 0, 0, 0.94, 0.41, 0.035, 0.03), [-1.04, -0.5, -0.08, 1.04, 0.5, 0.08], 0xa8ddd6, {
    seed: 15,
    lumps: 0.3,
    material: { shine: 0.65 },
  })
  screen.position.z = 0.075
  monitor.add(shell, screen)

  const flat = (w: number, h: number, colour: number) => {
    const geo = new THREE.BoxGeometry(w, h, 0.03)
    geo.translate(w / 2, 0, 0)
    const mesh = new THREE.Mesh(geo, kit.clay(colour, { vertexColors: false }))
    mesh.castShadow = false
    return mesh
  }

  // Title bar with three window dots and a tab.
  const titleBar = flat(1.78, 0.09, 0x39406e)
  titleBar.position.set(-0.89, 0.33, 0.125)
  monitor.add(titleBar)
  ;[0xd96a5f, GOLD, TEAL].forEach((colour, i) => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 10), kit.bead(colour, { gloss: 0.9 }))
    dot.position.set(-0.8 + i * 0.1, 0.33, 0.15)
    dot.castShadow = false
    monitor.add(dot)
  })
  const tab = flat(0.42, 0.055, CREAM)
  tab.position.set(-0.42, 0.33, 0.145)
  monitor.add(tab)

  // Code rows. Patterns repeat every three rows so the upward scroll loops
  // seamlessly over the 4 second cycle. Each segment is anchored at its
  // left edge so scaling it reads as typing.
  const rowPatterns: Array<Array<[number, number, number]>> = [
    // [indent, width, colour] segments per row
    [
      [0, 0.34, INDIGO],
      [0.4, 0.52, TEAL],
    ],
    [
      [0.14, 0.28, GOLD],
      [0.48, 0.4, INDIGO],
    ],
    [
      [0.14, 0.62, TEAL],
      [0.82, 0.22, VIOLET],
    ],
  ]
  const ROWS = 6
  const ROW_GAP = 0.135
  const ROW_TOP = 0.19
  const codeRows: Array<{ group: any; segments: any[] }> = []
  for (let r = 0; r < ROWS; r++) {
    const group = new THREE.Group()
    const segments: any[] = []
    for (const [indent, width, colour] of rowPatterns[r % 3] ?? []) {
      const seg = flat(width, 0.06, colour)
      seg.position.set(-0.86 + indent, 0, 0.135)
      group.add(seg)
      segments.push(seg)
    }
    monitor.add(group)
    codeRows.push({ group, segments })
  }

  // Blinking block cursor that hops along the second row.
  const cursor = flat(0.05, 0.085, GOLD)
  cursor.position.set(0.1, 0, 0.15)
  monitor.add(cursor)

  // Side window with a bouncing bar chart and a travelling dot.
  const panel = flat(0.52, 0.52, CREAM)
  panel.position.set(0.34, -0.06, 0.12)
  monitor.add(panel)
  const panelBar = flat(0.52, 0.07, VIOLET)
  panelBar.position.set(0.34, 0.165, 0.14)
  monitor.add(panelBar)
  const chartBars: any[] = []
  ;[TEAL, INDIGO, GOLD, TEAL, VIOLET].forEach((colour, i) => {
    const geo = new THREE.BoxGeometry(0.06, 0.3, 0.03)
    geo.translate(0, 0.15, 0)
    const bar = new THREE.Mesh(geo, kit.clay(colour, { vertexColors: false }))
    bar.position.set(0.41 + i * 0.095, -0.29, 0.145)
    bar.castShadow = false
    monitor.add(bar)
    chartBars.push(bar)
  })
  const chartDot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 10), kit.bead(0xd96a5f, { gloss: 0.9 }))
  chartDot.castShadow = false
  monitor.add(chartDot)

  // Soft screen glow that breathes in front of the display.
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.0, 0.95),
    new THREE.MeshBasicMaterial({
      color: 0x7fd8cc,
      transparent: true,
      opacity: 0.06,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  )
  glow.position.z = 0.2
  monitor.add(glow)

  const stand = piece(sd.capsule([0, -0.85, -0.05], [0, -0.45, -0.05], 0.07), [-0.16, -0.98, -0.2, 0.16, -0.35, 0.1], INK, { seed: 16 })
  monitor.add(stand)
  monitor.position.set(-0.5, 1.62, -0.52)
  monitor.rotation.y = 0.06
  scene.add(monitor)

  // Keyboard slab.
  const keyboard = piece(sd.box(0, 0, 0, 0.62, 0.045, 0.2, 0.04), [-0.72, -0.1, -0.3, 0.72, 0.1, 0.3], 0x39406e, { seed: 17 })
  keyboard.position.set(-0.55, 0.95, 0.12)
  keyboard.rotation.y = -0.05
  scene.add(keyboard)

  // Clay mouse beside the keyboard, with a gold scroll wheel.
  const mouse = new THREE.Group()
  const mouseBody = piece(sd.ellipsoid(0, 0, 0, 0.15, 0.085, 0.23), [-0.22, -0.14, -0.3, 0.22, 0.14, 0.3], VIOLET, {
    seed: 18,
  })
  mouse.add(mouseBody)
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 18), kit.clay(GOLD, {}))
  wheel.rotation.z = Math.PI / 2
  wheel.position.set(0, 0.08, -0.12)
  wheel.castShadow = true
  mouse.add(wheel)
  mouse.position.set(0.52, 0.96, 0.26)
  mouse.rotation.y = -0.25
  scene.add(mouse)

  // Mug with steam puffs. Unchanged, it was the favourite.
  const mug = piece(sd.cylinder(0, 0, 0, 0.12, 0.12, 0.045), [-0.2, -0.18, -0.2, 0.2, 0.18, 0.2], TEAL, { seed: 19 })
  mug.position.set(-1.28, 1.02, 0.22)
  scene.add(mug)
  const puffs: any[] = []
  for (let i = 0; i < 3; i++) {
    const puff = piece(sd.ellipsoid(0, 0, 0, 0.07, 0.1, 0.07), [-0.14, -0.16, -0.14, 0.14, 0.16, 0.14], 0xffffff, {
      seed: 30 + i,
      lumps: 0.5,
      dents: 0,
    })
    puff.castShadow = false
    scene.add(puff)
    puffs.push(puff)
  }

  // Home-lab rack tower with blinking bead lights.
  const rack = new THREE.Group()
  const tower = piece(sd.box(0, 0, 0, 0.44, 0.68, 0.44, 0.09), [-0.56, -0.8, -0.56, 0.56, 0.8, 0.56], 0x39406e, { seed: 20 })
  tower.position.y = 0.68
  rack.add(tower)
  const rackLights: any[] = []
  for (let row = 0; row < 4; row++) {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.05, 0.03), kit.clay(0x232a4d, {}))
    slot.position.set(0, 0.32 + row * 0.26, 0.45)
    rack.add(slot)
    for (let col = 0; col < 3; col++) {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 16, 12),
        kit.bead([TEAL, GOLD, VIOLET][col], { gloss: 0.9 }),
      )
      dot.position.set(-0.26 + col * 0.16, 0.42 + row * 0.26, 0.46)
      rack.add(dot)
      rackLights.push(dot)
    }
  }
  rack.position.set(1.62, 0, -0.42)
  rack.rotation.y = -0.22
  scene.add(rack)

  return {
    resize: fit,
    update(t: number) {
      // Quantize to 12fps steps so every motion keeps the stop-motion feel.
      const ft = Math.floor(t * 12) / 12

      // Code scrolls upward three rows per loop, segments typing in and
      // out as they go. Rows outside the screen window hide.
      const scroll = (ft / 4) * ROW_GAP * 3
      codeRows.forEach(({ group, segments }, r) => {
        const y = ROW_TOP - ((r * ROW_GAP + scroll) % (ROWS * ROW_GAP))
        group.position.y = y
        group.visible = y > -0.36 && y < 0.24
        segments.forEach((seg, s) => {
          const type = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(ft * Math.PI * 2 + r * 1.7 + s * 2.4))
          seg.scale.x = type
        })
      })

      // Cursor blinks and hops along its row in steps.
      const cursorRowY = ROW_TOP - ((ROW_GAP + scroll) % (ROWS * ROW_GAP))
      cursor.position.y = cursorRowY
      cursor.position.x = -0.05 + 0.09 * (Math.floor(ft * 3) % 4)
      cursor.visible = Math.floor(ft * 2) % 2 === 0 && cursorRowY > -0.36

      // Chart bars bounce, dot travels across their tops.
      chartBars.forEach((bar, i) => {
        bar.scale.y = 0.45 + 0.5 * (0.5 + 0.5 * Math.sin(ft * Math.PI * 2 + i * 1.25))
      })
      const dotPhase = (ft % 2) / 2
      chartDot.position.set(0.41 + dotPhase * 0.38, 0.02 + 0.07 * Math.sin(dotPhase * Math.PI * 4), 0.17)

      // Screen glow breathes.
      glow.material.opacity = 0.045 + 0.035 * (0.5 + 0.5 * Math.sin(ft * Math.PI))

      // Mouse wiggles side to side and clicks once a second.
      mouse.position.x = 0.52 + 0.035 * Math.sin(ft * Math.PI * 2)
      mouse.rotation.y = -0.25 + 0.08 * Math.sin(ft * Math.PI * 2 + 0.6)
      const click = ft % 1 > 0.85 ? 0.82 : 1
      mouse.scale.set(1, click, 1)
      wheel.rotation.x = ft * Math.PI * 2

      puffs.forEach((puff, i) => {
        const phase = (ft / 2 + i / 3) % 1
        puff.position.set(-1.28 + 0.05 * Math.sin(phase * Math.PI * 2 + i), 1.28 + phase * 0.42, 0.22)
        const s = 0.55 + phase * 0.9
        puff.scale.set(s, s, s)
        puff.visible = phase < 0.92
      })
      rackLights.forEach((dot, i) => {
        const on = Math.floor(ft * 2 + i) % 3 !== 0
        const s = on ? 1 : 0.55
        dot.scale.set(s, s, s)
      })
    },
  }
}
