import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'

export interface PointerState {
  /** Normalised pointer position over the hero, -1..1. */
  x: number
  y: number
  /** Angular velocity impulse added on tap (decays). */
  spin: number
}

export interface ScalesSceneProps {
  pointer: MutableRefObject<PointerState>
  /** Render loop runs only while the hero is visible. */
  active: boolean
  reducedMotion: boolean
  colors: { material: string; accent: string; accentLight: string }
  /** Called after the first frame with the model is rendered. */
  onReady?: () => void
  /** Deterministic still frame (used to render the poster image). */
  still?: boolean
}

const isSmallScreen = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

// ── Procedural scales of justice ────────────────────────────────────────────
// Every part is a lathe, tube or primitive: no model file to download.

const PIVOT_Y = 0.93
const ARM = 1.0
const HANG = 1.02 // chain length from the beam end to the pan rim
const SEG = 64

const v2 = (pts: [number, number][]) => pts.map(([x, y]) => new THREE.Vector2(x, y))

/** Black lacquer plinth with a gold trim ring. */
const BASE_PROFILE = v2([
  [0, -1.26], [0.74, -1.26], [0.78, -1.245], [0.79, -1.22], [0.79, -1.17], [0.77, -1.15],
  [0.6, -1.13], [0.56, -1.11], [0.55, -1.07], [0, -1.07],
])
/** Gold column: foot, shaft with collars, capital. */
const COLUMN_PROFILE = v2([
  [0, -1.07], [0.5, -1.07], [0.5, -1.05], [0.38, -1.03], [0.26, -0.99], [0.16, -0.93], [0.11, -0.86],
  [0.1, -0.8], [0.125, -0.78], [0.125, -0.75], [0.085, -0.73], [0.068, -0.6], [0.06, 0.55], [0.068, 0.66],
  [0.11, 0.7], [0.12, 0.74], [0.09, 0.77], [0.085, 0.8], [0.12, 0.83], [0.12, 0.86], [0, 0.88],
])
/** Shallow pan with a rolled lip (outer then inner surface → real thickness). */
const PAN_PROFILE = v2([
  [0, -0.165], [0.2, -0.158], [0.33, -0.115], [0.415, -0.035], [0.44, 0], [0.43, 0.008],
  [0.405, -0.022], [0.32, -0.1], [0.195, -0.143], [0, -0.15],
])

function useShadowTexture() {
  return useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')!
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    g.addColorStop(0, 'rgba(0,0,0,0.9)')
    g.addColorStop(0.4, 'rgba(0,0,0,0.45)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
}

/** Thin cylinder between two points. */
function rod(a: THREE.Vector3, b: THREE.Vector3, radius: number) {
  const len = a.distanceTo(b)
  const geo = new THREE.CylinderGeometry(radius, radius, len, 8, 1)
  geo.translate(0, len / 2, 0)
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()))
  geo.translate(a.x, a.y, a.z)
  return geo
}

function useScalesGeometry() {
  return useMemo(() => {
    const base = new THREE.LatheGeometry(BASE_PROFILE, SEG)
    const trim = new THREE.TorusGeometry(0.785, 0.012, 8, SEG).rotateX(Math.PI / 2).translate(0, -1.19, 0)
    const column = new THREE.LatheGeometry(COLUMN_PROFILE, SEG)
    const finial = new THREE.SphereGeometry(0.075, 32, 16).translate(0, 1.23, 0)
    const spire = new THREE.ConeGeometry(0.03, 0.16, 16).translate(0, 1.36, 0)
    const finialNeck = new THREE.CylinderGeometry(0.03, 0.05, 0.3, 16).translate(0, 1.04, 0)

    // Beam: gentle arch, thicker at the centre, with ball ends and a hub.
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-ARM, -0.04, 0),
      new THREE.Vector3(-ARM * 0.5, 0.03, 0),
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(ARM * 0.5, 0.03, 0),
      new THREE.Vector3(ARM, -0.04, 0),
    ])
    const beam = new THREE.TubeGeometry(curve, 96, 0.03, 12, false)
    const ends = [-ARM, ARM].map((x) => new THREE.SphereGeometry(0.05, 24, 12).translate(x, -0.04, 0))
    const hub = new THREE.CylinderGeometry(0.085, 0.085, 0.07, 32).rotateX(Math.PI / 2).translate(0, 0.02, 0)
    const hubCap = new THREE.TorusGeometry(0.085, 0.012, 8, 32).translate(0, 0.02, 0.035)
    const pointerNeedle = new THREE.ConeGeometry(0.022, 0.22, 12).rotateX(Math.PI).translate(0, -0.13, 0)

    // One pan assembly, hung from its own origin (the beam end).
    const rimY = -HANG
    const chains = [0, 1, 2].map((i) => {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6
      return rod(new THREE.Vector3(0, -0.02, 0), new THREE.Vector3(Math.cos(a) * 0.4, rimY + 0.004, Math.sin(a) * 0.4), 0.0055)
    })
    const hook = new THREE.TorusGeometry(0.03, 0.008, 8, 20).translate(0, -0.02, 0)
    const pan = new THREE.LatheGeometry(PAN_PROFILE, SEG).translate(0, rimY, 0)

    return { base, trim, column, finial, spire, finialNeck, beam, ends, hub, hubCap, pointerNeedle, chains, hook, pan }
  }, [])
}

function Scales({ pointer, reducedMotion, colors, onReady, still }: Omit<ScalesSceneProps, 'active'>) {
  const group = useRef<THREE.Group>(null)
  const beam = useRef<THREE.Group>(null)
  const pans = useRef<(THREE.Group | null)[]>([])
  const shadow = useRef<THREE.Mesh>(null)
  const angle = useRef(-0.5) // same angle as the poster → seamless cross-fade
  const smooth = useRef({ x: 0, y: 0, tilt: 0 })
  const readyFired = useRef(false)
  const shadowTex = useShadowTexture()
  const g = useScalesGeometry()

  useEffect(
    () => () => {
      Object.values(g)
        .flat()
        .forEach((geo) => geo.dispose())
    },
    [g],
  )

  const gold = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: colors.material,
        metalness: 1,
        roughness: 0.2,
        clearcoat: 0.5,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.5,
      }),
    [colors.material],
  )
  const lacquer = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#0d0d10',
        metalness: 0.2,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.2,
      }),
    [],
  )
  useEffect(() => () => gold.dispose(), [gold])
  useEffect(() => () => lacquer.dispose(), [lacquer])

  useFrame((state, delta) => {
    const grp = group.current
    if (!grp) return
    const dt = Math.min(delta, 1 / 20)
    const t = state.clock.elapsedTime
    const p = pointer.current
    const calm = reducedMotion || still

    const follow = 1 - Math.exp(-dt * 3.2)
    smooth.current.x += (p.x - smooth.current.x) * follow
    smooth.current.y += (p.y - smooth.current.y) * follow

    p.spin *= Math.exp(-dt * 2.2)
    if (!calm) angle.current += dt * 0.28 + p.spin * dt

    const float = calm ? 0 : Math.sin(t * 0.9) * 0.06
    grp.position.y = 0.02 + float
    grp.rotation.y = angle.current + smooth.current.x * 0.45
    grp.rotation.x = 0.12 - smooth.current.y * 0.18

    // The balance weighs: a slow oscillation, and it tips toward the pointer.
    const targetTilt = calm ? 0.05 : Math.sin(t * 0.7) * 0.07 - smooth.current.x * 0.16
    smooth.current.tilt += (targetTilt - smooth.current.tilt) * (1 - Math.exp(-dt * 2))
    const tilt = smooth.current.tilt
    if (beam.current) beam.current.rotation.z = tilt
    // Pans hang plumb whatever the beam angle, with a slight lag swing.
    pans.current.forEach((pan, i) => {
      if (pan) pan.rotation.z = -tilt + (calm ? 0 : Math.sin(t * 1.3 + i) * 0.015)
    })

    if (shadow.current) {
      const s = 1 - float * 1.6
      shadow.current.scale.set(2.4 * s, 1.1 * s, 1)
      ;(shadow.current.material as THREE.MeshBasicMaterial).opacity = 0.6 - float * 1.5
    }

    if (!readyFired.current) {
      readyFired.current = true
      requestAnimationFrame(() => onReady?.())
    }
  })

  return (
    <>
      <group ref={group} scale={0.98}>
        <mesh geometry={g.base} material={lacquer} />
        <mesh geometry={g.trim} material={gold} />
        <mesh geometry={g.column} material={gold} />
        <mesh geometry={g.finialNeck} material={gold} />
        <mesh geometry={g.finial} material={gold} />
        <mesh geometry={g.spire} material={gold} />
        <group ref={beam} position={[0, PIVOT_Y, 0]}>
          <mesh geometry={g.beam} material={gold} />
          <mesh geometry={g.hub} material={gold} />
          <mesh geometry={g.hubCap} material={gold} />
          <mesh geometry={g.pointerNeedle} material={gold} />
          {g.ends.map((geo, i) => (
            <mesh key={i} geometry={geo} material={gold} />
          ))}
          {[-ARM, ARM].map((x, i) => (
            <group key={x} position={[x, -0.04, 0]} ref={(el) => void (pans.current[i] = el)}>
              <mesh geometry={g.hook} material={gold} />
              {g.chains.map((geo, j) => (
                <mesh key={j} geometry={geo} material={gold} />
              ))}
              <mesh geometry={g.pan} material={gold} />
            </group>
          ))}
        </group>
      </group>
      <mesh ref={shadow} position={[0, -1.29, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} opacity={0.6} toneMapped={false} />
      </mesh>
    </>
  )
}

/**
 * Photo-studio environment map, baked once with PMREM from a handful of
 * emissive "softboxes" (the Lightformer technique) — no HDR file to download.
 * Metal is all reflection, so this is what makes the gold read as gold.
 */
function StudioEnvironment({ accent, accentLight }: { accent: string; accentLight: string }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const studio = new THREE.Scene()
    studio.background = new THREE.Color('#060606')
    const panels: { color: string; intensity: number; pos: [number, number, number]; scale: [number, number]; ring?: boolean }[] = [
      { color: '#ffffff', intensity: 2.6, pos: [0, 5, 1], scale: [8, 3] },
      { color: '#fff6e6', intensity: 2.2, pos: [-4.5, 1, 2], scale: [1.2, 7] },
      { color: '#ffffff', intensity: 1.1, pos: [4.5, 0.5, 2.5], scale: [0.7, 6] },
      { color: accent, intensity: 1.8, pos: [5, -1, -2], scale: [6, 4] },
      { color: accentLight, intensity: 1.4, pos: [-2, 2, -6], scale: [4, 4], ring: true },
      { color: '#2a2622', intensity: 1, pos: [0, -4, 2], scale: [8, 4] },
      { color: '#ffffff', intensity: 1.6, pos: [0, 1, 6], scale: [5, 0.6] },
    ]
    const disposables: { dispose: () => void }[] = []
    for (const p of panels) {
      const geo = p.ring ? new THREE.RingGeometry(0.5, 1, 64) : new THREE.PlaneGeometry(1, 1)
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color).multiplyScalar(p.intensity),
        side: THREE.DoubleSide,
        toneMapped: false,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...p.pos)
      mesh.scale.set(p.scale[0], p.scale[1], 1)
      mesh.lookAt(0, 0, 0)
      studio.add(mesh)
      disposables.push(geo, mat)
    }
    const pmrem = new THREE.PMREMGenerator(gl)
    const target = pmrem.fromScene(studio, 0.02)
    scene.environment = target.texture
    pmrem.dispose()
    disposables.forEach((d) => d.dispose())
    return () => {
      scene.environment = null
      target.dispose()
    }
  }, [gl, scene, accent, accentLight])
  return null
}

function Studio({ accent, accentLight }: { accent: string; accentLight: string }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[2.5, 5, 4]} intensity={2.4} color="#fff7e8" />
      <directionalLight position={[-1, 0.5, 6]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-4, 1.5, -3]} intensity={2.2} color={accentLight} />
      <directionalLight position={[4, -1, -2]} intensity={1.2} color={accent} />
      <StudioEnvironment accent={accent} accentLight={accentLight} />
    </>
  )
}

function FrameLoopController({ active }: { active: boolean }) {
  const { invalidate } = useThree()
  useEffect(() => {
    if (active) invalidate()
  }, [active, invalidate])
  return null
}

export default function ScalesScene(props: ScalesSceneProps) {
  const { active, colors, still } = props
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio || 1, isSmallScreen() ? 1.75 : 2))

  return (
    <Canvas
      dpr={dpr}
      frameloop={active || still ? 'always' : 'never'}
      camera={{ position: [0, 0.45, 7.3], fov: 30, near: 0.1, far: 50 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: !!still,
        toneMapping: THREE.NeutralToneMapping,
      }}
      onCreated={({ camera }) => camera.lookAt(0, 0.02, 0)}
      style={{ touchAction: 'pan-y' }}
      aria-hidden
    >
      <FrameLoopController active={active} />
      <PerformanceMonitor onDecline={() => setDpr(1)} flipflops={2} />
      <Studio accent={colors.accent} accentLight={colors.accentLight} />
      <Scales {...props} />
    </Canvas>
  )
}
