import { useEffect, useRef, useState } from 'react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import {
  SiOpenjdk,
  SiSpringboot,
  SiSpringsecurity,
  SiHibernate,
  SiApachemaven,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiNginx,
  SiLinux,
  SiGit,
  SiReact,
  SiVite,
  SiJavascript,
  SiPython,
  SiFastapi,
  SiHtml5,
  SiCss,
} from 'react-icons/si'
import { FaAws } from 'react-icons/fa'

/**
 * One entry per icosahedron face (20 faces).
 * `color` stays inside the site palette so the crystal reads as one object.
 */
const TECH_FACES = [
  { name: 'Java', Icon: SiOpenjdk, color: '#e7c99c' },
  { name: 'Spring Boot', Icon: SiSpringboot, color: '#9fe3b3' },
  { name: 'Spring Security', Icon: SiSpringsecurity, color: '#9fe3b3' },
  { name: 'Hibernate', Icon: SiHibernate, color: '#e7c99c' },
  { name: 'Maven', Icon: SiApachemaven, color: '#9fb9ff' },
  { name: 'MySQL', Icon: SiMysql, color: '#9fb9ff' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#9fb9ff' },
  { name: 'Redis', Icon: SiRedis, color: '#ff9f9f' },
  { name: 'Docker', Icon: SiDocker, color: '#9fb9ff' },
  { name: 'AWS', Icon: FaAws, color: '#e7c99c' },
  { name: 'Nginx', Icon: SiNginx, color: '#9fe3b3' },
  { name: 'Linux', Icon: SiLinux, color: '#e7c99c' },
  { name: 'Git', Icon: SiGit, color: '#ff9f9f' },
  { name: 'React', Icon: SiReact, color: '#9fb9ff' },
  { name: 'Vite', Icon: SiVite, color: '#b49bff' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#e7c99c' },
  { name: 'Python', Icon: SiPython, color: '#9fb9ff' },
  { name: 'FastAPI', Icon: SiFastapi, color: '#9fe3b3' },
  { name: 'HTML5', Icon: SiHtml5, color: '#ffb08a' },
  { name: 'CSS3', Icon: SiCss, color: '#b49bff' },
]

const FACET_PX = 256

/**
 * Draws a refined obsidian-glass medallion with a subtle metallic double bezel
 * and crisp rasterized SVG brand mark.
 */
function createFaceTexture({ Icon, color }) {
  const canvas = document.createElement('canvas')
  canvas.width = FACET_PX
  canvas.height = FACET_PX
  const ctx = canvas.getContext('2d')

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4

  const cx = 128
  const cy = 128
  const radius = 116

  // Soft ambient halo
  const halo = ctx.createRadialGradient(cx, cy, 24, cx, cy, 128)
  halo.addColorStop(0, 'rgba(231, 201, 156, 0.22)')
  halo.addColorStop(0.6, 'rgba(159, 185, 255, 0.08)')
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, FACET_PX, FACET_PX)

  // Solid deep obsidian disc for maximum icon contrast
  const discGrad = ctx.createRadialGradient(cx - 28, cy - 32, 10, cx, cy, radius)
  discGrad.addColorStop(0, '#182033')
  discGrad.addColorStop(0.68, '#0b0f1b')
  discGrad.addColorStop(1, '#05070d')

  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.fillStyle = discGrad
  ctx.fill()

  // Outer champagne-gold bezel
  ctx.lineWidth = 3
  ctx.strokeStyle = 'rgba(231, 201, 156, 0.72)'
  ctx.stroke()

  // Inner accent ring
  ctx.beginPath()
  ctx.arc(cx, cy, radius - 9, 0, Math.PI * 2)
  ctx.lineWidth = 2
  ctx.globalAlpha = 0.78
  ctx.strokeStyle = color
  ctx.stroke()
  ctx.globalAlpha = 1

  // Subtle top-left glass reflection arc
  ctx.beginPath()
  ctx.arc(cx, cy, radius - 14, -Math.PI * 0.82, -Math.PI * 0.25)
  ctx.lineWidth = 2.2
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
  ctx.stroke()

  let markup
  try {
    markup = renderToStaticMarkup(createElement(Icon, { color, fill: color, size: 134 }))
  } catch {
    return texture
  }

  const img = new Image()
  img.decoding = 'async'
  img.onload = () => {
    ctx.save()
    ctx.shadowColor = color
    ctx.shadowBlur = 12
    ctx.drawImage(img, cx - 67, cy - 67, 134, 134)
    ctx.restore()
    texture.needsUpdate = true
  }
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`

  return texture
}

/**
 * Soft circular radial texture for atmospheric starlight particles.
 */
function createParticleTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
  grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.65)')
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 64, 64)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Builds a precision-milled inner core jewel (faceted champagne-gold octahedron
 * framed by dual metallic crest rings) to sit inside the crystal.
 */
function createInnerCoreGroup(track) {
  const group = new THREE.Group()

  const jewelGeo = track(new THREE.OctahedronGeometry(0.42, 0))
  const jewelMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xe7c99c,
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.9,
      emissive: 0x3b2810,
      emissiveIntensity: 0.35,
      flatShading: true,
    })
  )
  const jewel = new THREE.Mesh(jewelGeo, jewelMat)
  group.add(jewel)

  const jewelEdgeGeo = track(new THREE.EdgesGeometry(jewelGeo))
  const jewelEdgeMat = track(
    new THREE.LineBasicMaterial({
      color: 0xfff0d4,
      transparent: true,
      opacity: 0.65,
    })
  )
  jewel.add(new THREE.LineSegments(jewelEdgeGeo, jewelEdgeMat))

  // Precision-milled circular crest ring around the inner jewel
  const crestRingGeo = track(new THREE.TorusGeometry(0.64, 0.018, 16, 96))
  const crestRingMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xe7c99c,
      metalness: 0.95,
      roughness: 0.18,
      clearcoat: 0.6,
      envMapIntensity: 1.8,
      emissive: 0x2e1f0c,
      emissiveIntensity: 0.25,
    })
  )
  const crestRing = new THREE.Mesh(crestRingGeo, crestRingMat)
  crestRing.rotation.x = Math.PI * 0.18
  group.add(crestRing)

  // Delicate secondary ice-titanium halo ring
  const innerHaloGeo = track(new THREE.TorusGeometry(0.74, 0.007, 12, 96))
  const innerHaloMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x9fb9ff,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: 0.7,
      envMapIntensity: 1.5,
    })
  )
  const innerHalo = new THREE.Mesh(innerHaloGeo, innerHaloMat)
  innerHalo.rotation.y = Math.PI * 0.28
  group.add(innerHalo)

  return { group, jewelMat, crestRingMat, innerHaloMat }
}

/**
 * Hero 3D centerpiece — a translucent faceted obsidian crystal housing a
 * sculpted champagne-gold core jewel, surrounded by refined tech medallions,
 * metallic gyroscopic rings, and an atmospheric starlight field.
 */
export default function Scene3D() {
  const mountRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      queueMicrotask(() => setFailed(true))
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
    camera.position.set(0, 0, 6.4)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearAlpha(0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.touchAction = 'pan-y'
    mount.appendChild(renderer.domElement)

    // Studio PMREM environment so gold & obsidian facets catch realistic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironment()
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04)
    scene.environment = envRT.texture
    roomEnv.dispose()

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const root = new THREE.Group()
    scene.add(root)

    /* ---------- Tracked disposables ---------- */
    const disposables = []
    const track = (item) => {
      disposables.push(item)
      return item
    }

    /* ---------- Inner precision core jewel ---------- */
    const innerCore = createInnerCoreGroup(track)
    root.add(innerCore.group)

    /* ---------- Inner architectural lattice ---------- */
    const innerGeo = track(new THREE.IcosahedronGeometry(0.98, 0))
    const innerMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x9fb9ff,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      })
    )
    const innerLattice = new THREE.Mesh(innerGeo, innerMat)
    root.add(innerLattice)

    /* ---------- Outer translucent obsidian-glass crystal ---------- */
    const CORE_RADIUS = 1.42
    const coreGeo = track(new THREE.IcosahedronGeometry(CORE_RADIUS, 1))
    const coreMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0b0f19,
        metalness: 0.12,
        roughness: 0.08,
        transparent: true,
        opacity: 0.34,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        ior: 1.55,
        reflectivity: 0.95,
        iridescence: 0.45,
        iridescenceIOR: 1.3,
        envMapIntensity: 2.0,
        flatShading: true,
        depthWrite: false,
      })
    )
    const core = new THREE.Mesh(coreGeo, coreMat)
    core.renderOrder = 2
    root.add(core)

    const edgeGeo = track(new THREE.EdgesGeometry(coreGeo))
    const edgeMat = track(
      new THREE.LineBasicMaterial({
        color: 0xe7c99c,
        transparent: true,
        opacity: 0.52,
      })
    )
    const edges = new THREE.LineSegments(edgeGeo, edgeMat)
    core.add(edges)

    // Precision gold vertex pins on the 12 primary icosahedron vertices
    const pinAnchorGeo = new THREE.IcosahedronGeometry(CORE_RADIUS, 0)
    const pinPositions = pinAnchorGeo.getAttribute('position')
    const uniqueVerts = []
    const vTmp = new THREE.Vector3()
    for (let i = 0; i < pinPositions.count; i += 1) {
      vTmp.fromBufferAttribute(pinPositions, i)
      if (!uniqueVerts.some((u) => u.distanceToSquared(vTmp) < 0.001)) {
        uniqueVerts.push(vTmp.clone())
      }
    }
    pinAnchorGeo.dispose()

    const pinGeo = track(new THREE.SphereGeometry(0.026, 10, 10))
    const pinMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xe7c99c,
        metalness: 0.95,
        roughness: 0.18,
        envMapIntensity: 1.6,
      })
    )
    uniqueVerts.forEach((vert) => {
      const pin = new THREE.Mesh(pinGeo, pinMat)
      pin.position.copy(vert)
      core.add(pin)
    })

    /* ---------- Tech medallions — spaced cleanly outside the crystal shell ---------- */
    const anchors = new THREE.IcosahedronGeometry(1, 0)
    const anchorPos = anchors.getAttribute('position')
    const a = new THREE.Vector3()
    const b = new THREE.Vector3()
    const c = new THREE.Vector3()
    const normal = new THREE.Vector3()
    const medallions = []

    const MEDALLION_RADIUS = CORE_RADIUS + 0.2

    for (let f = 0; f < anchorPos.count / 3; f += 1) {
      a.fromBufferAttribute(anchorPos, f * 3)
      b.fromBufferAttribute(anchorPos, f * 3 + 1)
      c.fromBufferAttribute(anchorPos, f * 3 + 2)

      normal.copy(a).add(b).add(c).divideScalar(3).normalize()

      const texture = track(createFaceTexture(TECH_FACES[f % TECH_FACES.length]))
      const plateMat = track(
        new THREE.SpriteMaterial({
          map: texture,
          transparent: true,
          depthWrite: false,
          opacity: 0.9,
        })
      )

      const plate = new THREE.Sprite(plateMat)
      plate.position.copy(normal).multiplyScalar(MEDALLION_RADIUS)
      plate.scale.setScalar(0.45)
      plate.renderOrder = 3
      core.add(plate)
      medallions.push(plate)
    }

    anchors.dispose()

    /* ---------- Precision gyroscopic orbital rings ---------- */
    const rings = []
    const ringSpecs = [
      {
        radius: 2.12,
        tube: 0.011,
        color: 0xe7c99c,
        emissive: 0x3b2a12,
        opacity: 0.72,
        tilt: [Math.PI / 2.35, 0, 0],
      },
      {
        radius: 2.52,
        tube: 0.008,
        color: 0x9fb9ff,
        emissive: 0x1a2645,
        opacity: 0.56,
        tilt: [Math.PI / 2, 0.52, 0.36],
      },
      {
        radius: 2.86,
        tube: 0.0055,
        color: 0xb49bff,
        emissive: 0x241a45,
        opacity: 0.4,
        tilt: [Math.PI / 1.75, -0.58, 0.22],
      },
    ]

    ringSpecs.forEach((spec) => {
      const geo = track(new THREE.TorusGeometry(spec.radius, spec.tube, 12, 180))
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: spec.color,
          emissive: spec.emissive,
          emissiveIntensity: 0.45,
          metalness: 0.88,
          roughness: 0.2,
          transparent: true,
          opacity: spec.opacity,
          envMapIntensity: 1.6,
        })
      )
      const ring = new THREE.Mesh(geo, mat)
      ring.rotation.set(...spec.tilt)
      root.add(ring)
      rings.push(ring)
    })

    // Orbiting luminous accent nodes attached to each ring
    const beads = []
    ringSpecs.forEach((spec, i) => {
      const geo = track(new THREE.SphereGeometry(0.042, 16, 16))
      const mat = track(
        new THREE.MeshBasicMaterial({ color: spec.color })
      )
      const bead = new THREE.Mesh(geo, mat)
      rings[i].add(bead)
      beads.push({ mesh: bead, radius: spec.radius, speed: 0.55 - i * 0.12, offset: i * 2.1 })
    })

    /* ---------- Atmospheric starlight particle field ---------- */
    const PARTICLE_COUNT = 520
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const radius = 2.7 + Math.random() * 3.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.72
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    const particleTex = track(createParticleTexture())
    const particleGeo = track(new THREE.BufferGeometry())
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = track(
      new THREE.PointsMaterial({
        color: 0xe6dcc8,
        map: particleTex,
        size: 0.055,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    )
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    /* ---------- Studio Lighting ---------- */
    const ambientLight = new THREE.AmbientLight(0x2a3350, 0.8)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffe8c8, 2.6)
    keyLight.position.set(3.4, 4.2, 3.8)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0x9fb9ff, 36, 16, 2)
    rimLight.position.set(-3.6, -2.2, 2.6)
    scene.add(rimLight)

    const underLight = new THREE.PointLight(0xc49a5e, 14, 12, 2)
    underLight.position.set(0.6, -3.2, -2)
    scene.add(underLight)

    // Warm core glow illuminating the PH emblem from within
    const coreGlow = new THREE.PointLight(0xe7c99c, 6, 4.5, 2)
    coreGlow.position.set(0, 0, 0.6)
    scene.add(coreGlow)

    /* ---------- Theme awareness ---------- */
    const applySceneTheme = (theme) => {
      const light = theme === 'light'
      renderer.toneMappingExposure = light ? 1.05 : 1.15
      ambientLight.intensity = light ? 1.2 : 0.8
      keyLight.intensity = light ? 2.2 : 2.6
      rimLight.intensity = light ? 22 : 36
      coreMat.color.set(light ? 0x1e263b : 0x0b0f19)
      coreMat.opacity = light ? 0.24 : 0.34
      edgeMat.color.set(light ? 0xb48844 : 0xe7c99c)
      edgeMat.opacity = light ? 0.58 : 0.52
      particleMat.color.set(light ? 0x9a9384 : 0xe6dcc8)
      particleMat.opacity = light ? 0.35 : 0.55
    }

    applySceneTheme(document.documentElement.dataset.theme || 'dark')
    const onThemeChange = (event) => applySceneTheme(event.detail)
    window.addEventListener('ph-theme', onThemeChange)

    /* ---------- Sizing ---------- */
    const resize = () => {
      const { clientWidth, clientHeight } = mount
      if (!clientWidth || !clientHeight) return
      renderer.setSize(clientWidth, clientHeight, false)
      camera.aspect = clientWidth / clientHeight
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    resize()

    /* ---------- Pointer parallax & interactive drag-to-rotate ---------- */
    const pointer = { x: 0, y: 0 }
    const ease = { x: 0, y: 0 }
    const drag = { active: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0, targetY: 0, targetX: 0 }

    const onPointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1

      if (drag.active) {
        const dx = event.clientX - drag.lastX
        const dy = event.clientY - drag.lastY
        drag.lastX = event.clientX
        drag.lastY = event.clientY
        drag.targetY += dx * 0.008
        drag.targetX = THREE.MathUtils.clamp(drag.targetX + dy * 0.006, -0.75, 0.75)
      }
    }

    const onPointerDown = (event) => {
      drag.active = true
      drag.lastX = event.clientX
      drag.lastY = event.clientY
      renderer.domElement.style.cursor = 'grabbing'
    }

    const onPointerUp = () => {
      if (!drag.active) return
      drag.active = false
      renderer.domElement.style.cursor = 'grab'
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)

    /* ---------- Render loop ---------- */
    const startedAt = performance.now()
    let frame = 0
    const worldPos = new THREE.Vector3()

    const renderFrame = () => {
      const t = (performance.now() - startedAt) / 1000

      ease.x += (pointer.x - ease.x) * 0.045
      ease.y += (pointer.y - ease.y) * 0.045
      drag.rotY += (drag.targetY - drag.rotY) * 0.08
      drag.rotX += (drag.targetX - drag.rotX) * 0.08

      // Outer crystal + medallions rotate gracefully with user parallax & drag
      core.rotation.y = t * 0.14 + ease.x * 0.38 + drag.rotY
      core.rotation.x = Math.sin(t * 0.22) * 0.07 + ease.y * 0.22 + drag.rotX

      // Inner gold core jewel counter-rotates smoothly inside the crystal
      innerCore.group.rotation.y = -t * 0.35 + ease.x * 0.3 + drag.rotY * 0.45
      innerCore.group.rotation.x = t * 0.22 + ease.y * 0.2 + drag.rotX * 0.45
      innerCore.group.position.y = Math.sin(t * 1.1) * 0.03

      innerLattice.rotation.y = -t * 0.28 + drag.rotY * 0.5
      innerLattice.rotation.x = t * 0.16 + drag.rotX * 0.5

      // Keep front-hemisphere medallions crisp and full-contrast; fade out behind the crystal
      for (let i = 0; i < medallions.length; i += 1) {
        const plate = medallions[i]
        plate.getWorldPosition(worldPos)
        const zRatio = worldPos.z / MEDALLION_RADIUS
        const frontOpacity = THREE.MathUtils.smoothstep(zRatio, -0.35, 0.15)
        plate.material.opacity = frontOpacity
        plate.visible = frontOpacity > 0.02
        const scaleFactor = THREE.MathUtils.clamp((zRatio + 1) * 0.5, 0, 1)
        plate.scale.setScalar(0.36 + scaleFactor * 0.13)
      }

      // Gyroscopic orbital rings & beads
      rings[0].rotation.z = t * 0.16
      rings[1].rotation.z = -t * 0.11
      rings[2].rotation.z = t * 0.08

      beads.forEach(({ mesh, radius, speed, offset }) => {
        const angle = t * speed + offset
        mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
      })

      particles.rotation.y = -t * 0.025
      particles.rotation.x = Math.sin(t * 0.1) * 0.04
      particles.position.x = ease.x * 0.24
      particles.position.y = -ease.y * 0.18

      renderer.render(scene, camera)
      frame = requestAnimationFrame(renderFrame)
    }

    if (reduceMotion) {
      renderer.render(scene, camera)
    } else {
      frame = requestAnimationFrame(renderFrame)
    }

    /* ---------- Cleanup ---------- */
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('ph-theme', onThemeChange)
      disposables.forEach((item) => item.dispose())
      envRT.dispose()
      pmremGenerator.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (failed) {
    return (
      <div className="scene-fallback">
        <div className="scene-fallback-orb" />
      </div>
    )
  }

  return <div className="scene-3d" ref={mountRef} aria-hidden="true" />
}
