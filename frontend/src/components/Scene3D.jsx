import { useEffect, useRef, useState } from 'react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as THREE from 'three'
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
 * Draws one round tech medallion: a dark disc, a hairline accent ring and the
 * brand mark. The mark is rasterised from the react-icons SVG so it stays crisp.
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
  const radius = 119

  // Soft halo behind the badge
  const glow = ctx.createRadialGradient(cx, cy, 12, cx, cy, 150)
  glow.addColorStop(0, 'rgba(231, 201, 156, 0.2)')
  glow.addColorStop(0.55, 'rgba(231, 201, 156, 0.07)')
  glow.addColorStop(1, 'rgba(231, 201, 156, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, FACET_PX, FACET_PX)

  // Round chip: an opaque disc with a hairline accent ring, so the badge reads
  // as one clean circle over the faceted shell.
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(8, 11, 18, 0.92)'
  ctx.fill()

  ctx.lineWidth = 2.5
  ctx.globalAlpha = 0.55
  ctx.strokeStyle = color
  ctx.stroke()
  ctx.globalAlpha = 1

  let markup
  try {
    markup = renderToStaticMarkup(createElement(Icon, { color, size: 132 }))
  } catch {
    return texture
  }

  const img = new Image()
  img.decoding = 'async'
  img.onload = () => {
    ctx.drawImage(img, cx - 66, cy - 66, 132, 132)
    texture.needsUpdate = true
  }
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`

  return texture
}

/**
 * Hero 3D centerpiece — a faceted obsidian crystal whose every triangle carries
 * a tech-stack mark, with champagne-gold edges, orbital rings and a particle field.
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
      setFailed(true)
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0, 6.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setClearAlpha(0)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    mount.appendChild(renderer.domElement)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const root = new THREE.Group()
    scene.add(root)

    /* ---------- Geometry / materials ---------- */
    const disposables = []
    const track = (item) => {
      disposables.push(item)
      return item
    }

    // Detail 1 rounds the silhouette into a geodesic sphere while the facets
    // stay large enough to keep the gem-like shading.
    const CORE_RADIUS = 1.45
    const coreGeo = track(new THREE.IcosahedronGeometry(CORE_RADIUS, 1))
    const coreMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x0a0d14,
        metalness: 0.94,
        roughness: 0.26,
        flatShading: true,
      })
    )
    const core = new THREE.Mesh(coreGeo, coreMat)
    root.add(core)

    const edgeGeo = track(new THREE.EdgesGeometry(coreGeo))
    const edgeMat = track(
      new THREE.LineBasicMaterial({
        color: 0xe7c99c,
        transparent: true,
        opacity: 0.6,
      })
    )
    const edges = new THREE.LineSegments(edgeGeo, edgeMat)
    core.add(edges)

    /* ---------- Tech medallions — 20 centres spread evenly over the sphere ----------
       Sprites stay camera-facing, so every mark stays a perfect circle while
       the shell spins instead of flattening into ellipses at the horizon. */
    const anchors = new THREE.IcosahedronGeometry(1, 0)
    const anchorPos = anchors.getAttribute('position')
    const a = new THREE.Vector3()
    const b = new THREE.Vector3()
    const c = new THREE.Vector3()
    const normal = new THREE.Vector3()

    for (let f = 0; f < anchorPos.count / 3; f += 1) {
      a.fromBufferAttribute(anchorPos, f * 3)
      b.fromBufferAttribute(anchorPos, f * 3 + 1)
      c.fromBufferAttribute(anchorPos, f * 3 + 2)

      // Direction of each base-icosahedron triangle — evenly spaced anchors
      normal.copy(a).add(b).add(c).divideScalar(3).normalize()

      const texture = track(createFaceTexture(TECH_FACES[f % TECH_FACES.length]))
      const plateMat = track(
        new THREE.SpriteMaterial({
          map: texture,
          transparent: true,
          depthWrite: false,
        })
      )

      const plate = new THREE.Sprite(plateMat)
      plate.position.copy(normal).multiplyScalar(CORE_RADIUS + 0.02)
      plate.scale.setScalar(0.58)
      plate.renderOrder = 1
      root.add(plate)
    }

    anchors.dispose()

    // Inner wire shell — gives the crystal visible internal structure
    const innerGeo = track(new THREE.IcosahedronGeometry(0.92, 0))
    const innerMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x9fb9ff,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      })
    )
    const inner = new THREE.Mesh(innerGeo, innerMat)
    root.add(inner)

    /* ---------- Orbital rings ---------- */
    const rings = []
    const ringSpecs = [
      { radius: 2.15, tube: 0.008, color: 0xe7c99c, opacity: 0.55, tilt: [Math.PI / 2.35, 0, 0] },
      { radius: 2.6, tube: 0.006, color: 0x9fb9ff, opacity: 0.42, tilt: [Math.PI / 2, 0.5, 0.35] },
      { radius: 2.95, tube: 0.004, color: 0xb49bff, opacity: 0.3, tilt: [Math.PI / 1.75, -0.6, 0.2] },
    ]

    ringSpecs.forEach((spec) => {
      const geo = track(new THREE.TorusGeometry(spec.radius, spec.tube, 8, 160))
      const mat = track(
        new THREE.MeshBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: spec.opacity,
        })
      )
      const ring = new THREE.Mesh(geo, mat)
      ring.rotation.set(...spec.tilt)
      root.add(ring)
      rings.push(ring)
    })

    // Orbiting accent beads
    const beads = []
    for (let i = 0; i < 3; i += 1) {
      const geo = track(new THREE.SphereGeometry(0.045, 14, 14))
      const mat = track(
        new THREE.MeshBasicMaterial({ color: i === 1 ? 0x9fb9ff : 0xe7c99c })
      )
      const bead = new THREE.Mesh(geo, mat)
      beads.push(bead)
      root.add(bead)
    }

    /* ---------- Particle field ---------- */
    const PARTICLE_COUNT = 620
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const radius = 2.6 + Math.random() * 3.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.72
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    const particleGeo = track(new THREE.BufferGeometry())
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = track(
      new THREE.PointsMaterial({
        color: 0xdcd3c2,
        size: 0.026,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    )
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    /* ---------- Lighting ---------- */
    const ambientLight = new THREE.AmbientLight(0x2a3350, 1.1)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffe3bb, 3.1)
    keyLight.position.set(3.4, 4.2, 3.6)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0x8ea7ff, 42, 16, 2)
    rimLight.position.set(-3.6, -2.4, 2.4)
    scene.add(rimLight)

    const underLight = new THREE.PointLight(0xc49a5e, 16, 12, 2)
    underLight.position.set(0.6, -3.2, -2)
    scene.add(underLight)

    /* ---------- Theme awareness ---------- */
    const applySceneTheme = (theme) => {
      const light = theme === 'light'
      ambientLight.intensity = light ? 1.6 : 1.1
      keyLight.intensity = light ? 2.5 : 3.1
      rimLight.intensity = light ? 26 : 42
      edgeMat.color.set(light ? 0xb98f4e : 0xe7c99c)
      edgeMat.opacity = light ? 0.6 : 0.5
      particleMat.color.set(light ? 0x9a9384 : 0xdcd3c2)
      particleMat.opacity = light ? 0.4 : 0.62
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

    /* ---------- Pointer parallax ---------- */
    const pointer = { x: 0, y: 0 }
    const ease = { x: 0, y: 0 }

    const onPointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    /* ---------- Render loop ---------- */
    const startedAt = performance.now()
    let frame = 0

    const renderFrame = () => {
      const t = (performance.now() - startedAt) / 1000

      ease.x += (pointer.x - ease.x) * 0.045
      ease.y += (pointer.y - ease.y) * 0.045

      root.rotation.y = t * 0.13 + ease.x * 0.42
      root.rotation.x = Math.sin(t * 0.22) * 0.06 + ease.y * 0.26

      inner.rotation.y = -t * 0.32
      inner.rotation.x = t * 0.18

      rings[0].rotation.z = t * 0.16
      rings[1].rotation.z = -t * 0.11
      rings[2].rotation.z = t * 0.08

      beads[0].position.set(Math.cos(t * 0.7) * 2.15, Math.sin(t * 0.7) * 2.15, 0)
      beads[1].position.set(Math.cos(t * 0.5 + 2) * 2.6, 0, Math.sin(t * 0.5 + 2) * 2.6)
      beads[2].position.set(0, Math.cos(t * 0.42 + 1) * 2.95, Math.sin(t * 0.42 + 1) * 2.95)

      particles.rotation.y = -t * 0.028
      particles.rotation.x = Math.sin(t * 0.1) * 0.05

      particles.position.x = ease.x * 0.28
      particles.position.y = -ease.y * 0.22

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
      window.removeEventListener('ph-theme', onThemeChange)
      disposables.forEach((item) => item.dispose())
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
