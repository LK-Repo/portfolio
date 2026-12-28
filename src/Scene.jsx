import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'

const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const Box = ({ size, at = [0, 0, 0], color = '#c7d2fe', glow = 0 }) => (
  <mesh position={at}>
    {size[0] === size[1] && size[1] === size[2] ? <sphereGeometry args={[size[0] * 0.7, 24, 24]} /> : <capsuleGeometry args={[Math.min(size[0], size[2]) / 2, Math.max(size[1] - Math.min(size[0], size[2]), 0.01), 6, 16]} />}
    <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} emissive={color} emissiveIntensity={glow} />
  </mesh>
)

// A limb pivots at its top; the lower part bends at the knee or elbow.
function Limb({ at, upper, lower, w }) {
  return (
    <group position={at} ref={upper}>
      <Box size={[w, 0.6, w]} at={[0, -0.3, 0]} />
      <group position={[0, -0.62, 0]} ref={lower}>
        <Box size={[w * 0.85, 0.6, w * 0.85]} at={[0, -0.3, 0]} color="#818cf8" />
        <Box size={[w, 0.12, w * 1.8]} at={[0, -0.63, 0.1]} color="#22d3ee" glow={0.5} />
      </group>
    </group>
  )
}

function Robot() {
  const root = useRef()
  const [lU, lL, rU, rL, aU, aL, bU, bL] = Array.from({ length: 8 }, () => useRef())
  const { width, height } = useThree((s) => s.viewport)

  useFrame(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime
    const s = Math.sin(t * 4)
    lU.current.rotation.x = s * 0.6
    rU.current.rotation.x = -s * 0.6
    lL.current.rotation.x = Math.max(0, -Math.cos(t * 4)) * 0.9
    rL.current.rotation.x = Math.max(0, Math.cos(t * 4)) * 0.9
    aU.current.rotation.x = -s * 0.5
    bU.current.rotation.x = s * 0.5
    aL.current.rotation.x = bL.current.rotation.x = -0.4

    // walk left and right along the bottom of the screen, turning at the ends
    const range = width * 0.35
    const p = t * 0.25
    root.current.position.x = Math.sin(p) * range
    root.current.position.y = -height / 2 + 0.6 + Math.abs(Math.cos(t * 4)) * 0.06
    root.current.rotation.y = still ? -0.5 : Math.tanh(Math.cos(p) * 5) * 1.2
  })

  return (
    <group ref={root} scale={0.42}>
      <Box size={[0.9, 1, 0.5]} at={[0, 0.5, 0]} />
      <Box size={[0.3, 0.3, 0.05]} at={[0, 0.6, 0.27]} color="#22d3ee" glow={1} />
      <mesh position={[0, 1.38, 0]}><sphereGeometry args={[0.4, 32, 32]} /><meshStandardMaterial color="#e0e7ff" metalness={0.5} roughness={0.25} /></mesh>
      <mesh position={[0, 1.38, 0.17]} scale={[1, 0.65, 0.75]}><sphereGeometry args={[0.32, 32, 32]} /><meshStandardMaterial color="#0b1030" /></mesh>
      <Box size={[0.09, 0.09, 0.09]} at={[-0.11, 1.4, 0.42]} color="#22d3ee" glow={2} />
      <Box size={[0.09, 0.09, 0.09]} at={[0.11, 1.4, 0.42]} color="#22d3ee" glow={2} />
      <Box size={[0.05, 0.25, 0.05]} at={[0, 1.72, 0]} />
      <Box size={[0.12, 0.12, 0.12]} at={[0, 1.88, 0]} color="#f472b6" glow={1} />
      <Limb at={[-0.25, 0, 0]} upper={lU} lower={lL} w={0.26} />
      <Limb at={[0.25, 0, 0]} upper={rU} lower={rL} w={0.26} />
      <Limb at={[-0.6, 0.95, 0]} upper={aU} lower={aL} w={0.2} />
      <Limb at={[0.6, 0.95, 0]} upper={bU} lower={bL} w={0.2} />
    </group>
  )
}

// Points joined into a slowly turning "neural network"
function Network() {
  const ref = useRef()
  const [dots, lines] = useMemo(() => {
    const p = Array.from({ length: 90 }, () => [0, 1, 2].map(() => (Math.random() - 0.5) * 12))
    const l = []
    p.forEach((a, i) => p.slice(i + 1).forEach((b) => {
      if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 2.6) l.push(...a, ...b)
    }))
    return [new Float32Array(p.flat()), new Float32Array(l)]
  }, [])
  useFrame(({ pointer }, dt) => {
    if (still) return
    ref.current.rotation.y += dt * 0.05
    ref.current.rotation.x += (pointer.y * 0.2 - ref.current.rotation.x) * 0.03
  })
  return (
    <group ref={ref} position={[0, 0, -4]}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[dots, 3]} /></bufferGeometry>
        <pointsMaterial color="#22d3ee" size={0.08} />
      </points>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#6366f1" transparent opacity={0.25} />
      </lineSegments>
    </group>
  )
}

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]} eventSource={document.body} eventPrefix="client">
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <Network />
        <Robot />
      </Canvas>
    </div>
  )
}
