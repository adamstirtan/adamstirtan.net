// "A small clay Dex at a desk with an ultrawide monitor and a six-key deck,
// beside a home-lab rack, under a crescent moon, on a lavender mat."
// Scene module for the claymation kit (https://github.com/fournarin/claymation).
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
  const { sd, op, piece, eye } = kit
  const fit = (a: number) =>
    kit.frame(camera, a, { target: [0, 0.95, 0], dir: [0.22, 0.52, 1], width: 4.45, height: 2.95, fov: 30 })
  fit(aspect)

  const INK = 0x232a4d
  const INDIGO = 0x4a5fc0
  const LAVENDER = 0xdde2f6
  const TEAL = 0x2fb3a6
  const AMBER = 0xd9a05f
  const GOLD = 0xe8b84b
  const CREAM = 0xf4e9d6

  // Lavender mat the whole set sits on, so it floats on the page colour.
  const mat = piece(sd.cylinder(0, 0.05, 0, 2.15, 0.06, 0.05), [-2.3, -0.05, -2.3, 2.3, 0.2, 2.3], LAVENDER, {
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

  // Ultrawide monitor with a pale teal screen and clay code lines.
  const monitor = new THREE.Group()
  const shell = piece(sd.box(0, 0, 0, 1.08, 0.54, 0.08, 0.07), [-1.2, -0.66, -0.16, 1.2, 0.66, 0.16], INK, { seed: 14 })
  const screen = piece(sd.box(0, 0, 0, 0.94, 0.41, 0.035, 0.03), [-1.04, -0.5, -0.08, 1.04, 0.5, 0.08], 0xa8ddd6, {
    seed: 15,
    lumps: 0.3,
    material: { shine: 0.65 },
  })
  screen.position.z = 0.075
  monitor.add(shell, screen)
  const lineColours = [INDIGO, TEAL, GOLD, INDIGO]
  const lines: any[] = []
  lineColours.forEach((colour, i) => {
    const width = [0.95, 0.65, 0.8, 0.5][i] ?? 0.6
    const line = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.055, 0.03),
      kit.clay(colour, { vertexColors: false }),
    )
    line.position.set(-0.82 + width / 2, 0.24 - i * 0.16, 0.13)
    line.castShadow = false
    monitor.add(line)
    lines.push(line)
  })
  const stand = piece(sd.capsule([0, -0.85, -0.05], [0, -0.45, -0.05], 0.07), [-0.16, -0.98, -0.2, 0.16, -0.35, 0.1], INK, { seed: 16 })
  monitor.add(stand)
  monitor.position.set(-0.5, 1.62, -0.52)
  monitor.rotation.y = 0.06
  scene.add(monitor)

  // Keyboard slab and the six-key deck with coloured keys.
  const keyboard = piece(sd.box(0, 0, 0, 0.62, 0.045, 0.2, 0.04), [-0.72, -0.1, -0.3, 0.72, 0.1, 0.3], 0x39406e, { seed: 17 })
  keyboard.position.set(-0.55, 0.95, 0.12)
  keyboard.rotation.y = -0.05
  scene.add(keyboard)

  const deck = new THREE.Group()
  const deckBase = piece(sd.box(0, 0, 0, 0.36, 0.05, 0.26, 0.045), [-0.45, -0.12, -0.35, 0.45, 0.12, 0.35], INK, { seed: 18 })
  deck.add(deckBase)
  const keyColours = [GOLD, TEAL, INDIGO, 0x8a82cd, AMBER, TEAL]
  keyColours.forEach((colour, i) => {
    const key = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.05, 0.15), kit.clay(colour, {}))
    key.position.set(-0.21 + (i % 3) * 0.21, 0.07, -0.12 + Math.floor(i / 3) * 0.23)
    key.castShadow = true
    deck.add(key)
  })
  deck.position.set(0.58, 0.97, 0.3)
  deck.rotation.set(0.5, -0.18, 0)
  scene.add(deck)

  // Mug with steam puffs.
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
        kit.bead([TEAL, GOLD, 0x8a82cd][col], { gloss: 0.9 }),
      )
      dot.position.set(-0.26 + col * 0.16, 0.42 + row * 0.26, 0.46)
      rack.add(dot)
      rackLights.push(dot)
    }
  }
  rack.position.set(1.62, 0, -0.42)
  rack.rotation.y = -0.22
  scene.add(rack)

  // Dex: a round indigo clay figure with a gold orbit ring.
  const dex = new THREE.Group()
  const torso = sd.ellipsoid(0, 0.46, 0, 0.36, 0.44, 0.32)
  const body = piece(
    op.blend(
      0.09,
      torso,
      sd.capsule([-0.32, 0.5, 0.05], [-0.52, 0.3, 0.16], 0.1, 0.085),
      sd.capsule([0.32, 0.5, 0.05], [0.54, 0.62, 0.16], 0.1, 0.085),
    ),
    [-0.68, 0, -0.44, 0.68, 1.0, 0.44],
    INDIGO,
    { seed: 21 },
  )
  const belly = piece(op.skin(torso, sd.ellipsoid(0, 0.36, 0.28, 0.22, 0.26, 0.26), 0.04, 0.04), [-0.32, 0.02, 0, 0.32, 0.72, 0.5], CREAM, {
    seed: 22,
    lumps: 0.5,
  })
  const feet = piece(
    op.union(sd.ellipsoid(-0.18, 0.06, 0.16, 0.15, 0.08, 0.2), sd.ellipsoid(0.18, 0.06, 0.16, 0.15, 0.08, 0.2)),
    [-0.42, -0.02, -0.08, 0.42, 0.18, 0.42],
    TEAL,
    { seed: 23 },
  )
  dex.add(body, belly, feet)
  const eyes: any[] = []
  for (const s of [-1, 1]) {
    const e = eye(0.085)
    e.position.set(s * 0.15, 0.66, 0.29)
    e.rotation.y = s * 0.14
    dex.add(e)
    eyes.push(e)
  }
  const orbit = new THREE.Group()
  const ring = piece(sd.torus(0, 0, 0, 0.56, 0.035), [-0.66, -0.1, -0.66, 0.66, 0.1, 0.66], GOLD, {
    seed: 24,
    detail: 40,
    lumps: 0.5,
    dents: 0,
  })
  const companion = piece(sd.sphere(0, 0, 0, 0.085), [-0.14, -0.14, -0.14, 0.14, 0.14, 0.14], TEAL, { seed: 25, dents: 0 })
  companion.position.set(0.56, 0, 0)
  orbit.add(ring, companion)
  orbit.position.y = 0.48
  orbit.rotation.set(1.15, 0, 0.35)
  dex.add(orbit)
  dex.position.set(-1.42, 0, 0.88)
  dex.scale.setScalar(0.92)
  dex.rotation.y = 0.12
  scene.add(dex)

  // Crescent moon and a few gold stars behind the set.
  const moon = piece(op.carve(0.03, sd.sphere(0, 0, 0, 0.3), sd.sphere(0.17, 0.08, 0.05, 0.26)), [-0.4, -0.4, -0.4, 0.4, 0.4, 0.4], GOLD, {
    seed: 26,
    lumps: 0.5,
  })
  moon.position.set(1.5, 2.18, -0.9)
  moon.rotation.set(0, 0.55, -0.4)
  moon.castShadow = false
  scene.add(moon)
  const stars: any[] = []
  ;[
    [-1.9, 2.1, -0.9],
    [-0.9, 2.45, -1.0],
    [0.7, 2.35, -0.95],
    [1.25, 1.95, -0.9],
  ].forEach((pos, i) => {
    const star = piece(sd.ellipsoid(0, 0, 0, 0.07, 0.07, 0.045), [-0.13, -0.13, -0.1, 0.13, 0.13, 0.1], GOLD, {
      seed: 40 + i,
      dents: 0,
      lumps: 0.4,
    })
    star.position.set(pos[0], pos[1], pos[2])
    star.castShadow = false
    scene.add(star)
    stars.push(star)
  })

  return {
    resize: fit,
    update(t: number) {
      const hop = kit.hop(t, 2, 0.13)
      dex.position.y = hop.y
      kit.squash(dex, hop.s)
      dex.rotation.z = 0.05 * Math.sin((t * Math.PI) / 2)
      orbit.rotation.y = (t * Math.PI) / 2
      const blink = t % 2 > 1.82 && t % 2 < 1.98 ? 0.12 : 1
      eyes.forEach((e) => e.scale.set(1, blink, 1))
      puffs.forEach((puff, i) => {
        const phase = (t / 2 + i / 3) % 1
        puff.position.set(-1.28 + 0.05 * Math.sin(phase * Math.PI * 2 + i), 1.28 + phase * 0.42, 0.22)
        const s = 0.55 + phase * 0.9
        puff.scale.set(s, s, s)
        puff.visible = phase < 0.92
      })
      rackLights.forEach((dot, i) => {
        const on = Math.floor(t * 2 + i) % 3 !== 0
        const s = on ? 1 : 0.55
        dot.scale.set(s, s, s)
      })
      lines.forEach((line, i) => {
        line.position.x = -0.82 + line.geometry.parameters.width / 2 + 0.03 * Math.sin((t * Math.PI) / 2 + i * 1.3)
      })
      moon.position.y = 2.18 + 0.05 * Math.sin((t * Math.PI) / 2)
      stars.forEach((star, i) => {
        const s = 0.85 + 0.3 * Math.sin((t * Math.PI) / 1 + i * 1.7)
        star.scale.set(s, s, s)
      })
    },
  }
}
