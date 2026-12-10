import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { ExtrudeGeometry, MathUtils, Shape, type Group } from 'three'

type SlabProps = ThreeElements['mesh'] & {
  width: number
  height: number
  radius?: number
  depth?: number
}

function roundedSlabGeometry(width: number, height: number, radius: number, depth: number) {
  const shape = new Shape()
  const x = -width / 2
  const y = -height / 2
  const r = Math.min(radius, width / 2, height / 2)

  shape.moveTo(x + r, y)
  shape.lineTo(x + width - r, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + r)
  shape.lineTo(x + width, y + height - r)
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  shape.lineTo(x + r, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)

  const geometry = new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    curveSegments: 8,
  })

  geometry.center()
  return geometry
}

function Slab({ width, height, radius = 0.12, depth = 0.1, children, ...props }: SlabProps) {
  const geometry = useMemo(
    () => roundedSlabGeometry(width, height, radius, depth),
    [depth, height, radius, width],
  )

  useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <mesh geometry={geometry} {...props}>
      {children}
    </mesh>
  )
}

function ContentLine({ x, y, width, color, opacity = 1 }: { x: number; y: number; width: number; color: string; opacity?: number }) {
  return (
    <mesh position={[x + width / 2, y, 0.118]}>
      <boxGeometry args={[width, 0.036, 0.008]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
    </mesh>
  )
}

function BrowserWindow() {
  const group = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    const time = clock.elapsedTime
    group.current.position.y = 0.16 + Math.sin(time * 0.65) * 0.045
    group.current.rotation.z = -0.02 + Math.sin(time * 0.45) * 0.012
  })

  return (
    <group ref={group} position={[-0.38, 0.12, 0]} rotation={[0.06, -0.26, -0.015]}>
      <Slab width={2.72} height={1.74} radius={0.17} depth={0.16}>
        <meshStandardMaterial color="#1a2759" metalness={0.6} roughness={0.28} />
      </Slab>

      <Slab width={2.48} height={1.5} radius={0.12} depth={0.012} position={[0, 0, 0.09]}>
        <meshStandardMaterial color="#080d21" metalness={0.15} roughness={0.78} />
      </Slab>

      <mesh position={[-1.02, 0.66, 0.12]}>
        <circleGeometry args={[0.028, 18]} />
        <meshBasicMaterial color="#dbe4ff" toneMapped={false} />
      </mesh>
      <mesh position={[-0.92, 0.66, 0.12]}>
        <circleGeometry args={[0.028, 18]} />
        <meshBasicMaterial color="#7588c9" toneMapped={false} />
      </mesh>
      <mesh position={[-0.82, 0.66, 0.12]}>
        <circleGeometry args={[0.028, 18]} />
        <meshBasicMaterial color="#46547f" toneMapped={false} />
      </mesh>
      <ContentLine x={-1.18} y={0.66} width={0.12} color="#7f95ff" opacity={0.7} />

      <mesh position={[-0.74, 0.06, 0.118]}>
        <boxGeometry args={[0.008, 1.08, 0.006]} />
        <meshBasicMaterial color="#2d3b6c" transparent opacity={0.7} toneMapped={false} />
      </mesh>

      <ContentLine x={-1.12} y={0.38} width={0.28} color="#93a8ff" opacity={0.9} />
      <ContentLine x={-1.12} y={0.22} width={0.2} color="#4b5d95" />
      <ContentLine x={-1.12} y={0.06} width={0.24} color="#4b5d95" />
      <ContentLine x={-1.12} y={-0.1} width={0.16} color="#4b5d95" />
      <ContentLine x={-1.12} y={-0.26} width={0.26} color="#4b5d95" />
      <ContentLine x={-1.12} y={-0.42} width={0.18} color="#4b5d95" />

      <ContentLine x={-0.57} y={0.4} width={0.42} color="#6d8bff" />
      <ContentLine x={-0.45} y={0.27} width={0.8} color="#c8d3ff" opacity={0.85} />
      <ContentLine x={-0.45} y={0.14} width={0.56} color="#7f95ff" opacity={0.75} />
      <ContentLine x={-0.32} y={0.01} width={0.9} color="#c8d3ff" opacity={0.7} />
      <ContentLine x={-0.32} y={-0.12} width={0.62} color="#c8d3ff" opacity={0.55} />
      <ContentLine x={-0.45} y={-0.25} width={0.5} color="#6d8bff" opacity={0.85} />
      <ContentLine x={-0.57} y={-0.38} width={0.76} color="#c8d3ff" opacity={0.45} />
      <ContentLine x={-0.57} y={-0.51} width={0.4} color="#c8d3ff" opacity={0.28} />

      <mesh position={[0.78, 0.35, 0.12]}>
        <boxGeometry args={[0.38, 0.12, 0.01]} />
        <meshBasicMaterial color="#2f479d" toneMapped={false} />
      </mesh>
      <mesh position={[0.78, 0.18, 0.12]}>
        <boxGeometry args={[0.38, 0.08, 0.01]} />
        <meshBasicMaterial color="#1d2d63" toneMapped={false} />
      </mesh>
    </group>
  )
}

function Phone() {
  const group = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    const time = clock.elapsedTime
    group.current.position.y = -0.46 + Math.sin(time * 0.75 + 1.2) * 0.05
    group.current.rotation.z = 0.08 + Math.sin(time * 0.5) * 0.015
  })

  return (
    <group ref={group} position={[1.32, -0.46, 0.68]} rotation={[0.04, -0.38, 0.08]}>
      <Slab width={0.72} height={1.42} radius={0.16} depth={0.12}>
        <meshStandardMaterial color="#16214c" metalness={0.66} roughness={0.26} />
      </Slab>

      <Slab width={0.6} height={1.26} radius={0.11} depth={0.01} position={[0, 0, 0.07]}>
        <meshStandardMaterial color="#080d21" metalness={0.1} roughness={0.8} />
      </Slab>

      <mesh position={[0, 0.62, 0.085]}>
        <boxGeometry args={[0.2, 0.035, 0.01]} />
        <meshBasicMaterial color="#313e70" toneMapped={false} />
      </mesh>

      <ContentLine x={-0.22} y={0.43} width={0.3} color="#c8d3ff" opacity={0.85} />
      <ContentLine x={-0.22} y={0.31} width={0.18} color="#6d8bff" opacity={0.9} />

      <mesh position={[0, 0.08, 0.085]}>
        <boxGeometry args={[0.48, 0.3, 0.01]} />
        <meshBasicMaterial color="#15245c" toneMapped={false} />
      </mesh>
      <mesh position={[-0.12, 0.17, 0.095]}>
        <circleGeometry args={[0.065, 24]} />
        <meshBasicMaterial color="#6d8bff" toneMapped={false} />
      </mesh>
      <ContentLine x={-0.24} y={0.02} width={0.24} color="#93a8ff" opacity={0.8} />
      <ContentLine x={-0.24} y={-0.07} width={0.34} color="#4b5d95" />

      <ContentLine x={-0.22} y={-0.26} width={0.4} color="#c8d3ff" opacity={0.55} />
      <ContentLine x={-0.22} y={-0.37} width={0.28} color="#c8d3ff" opacity={0.35} />

      <mesh position={[0, -0.53, 0.085]}>
        <boxGeometry args={[0.48, 0.08, 0.01]} />
        <meshBasicMaterial color="#263a86" toneMapped={false} />
      </mesh>
    </group>
  )
}

type MetricCardProps = {
  position: [number, number, number]
  rotation: [number, number, number]
  width: number
  height: number
  accent: string
  bars: number[]
}

function MetricCard({ position, rotation, width, height, accent, bars }: MetricCardProps) {
  const geometryBars = bars.map((heightValue, index) => {
    const gap = 0.055
    const start = -((bars.length - 1) * gap) / 2

    return {
      height: heightValue,
      x: start + index * gap,
      y: -height / 2 + heightValue / 2 + 0.08,
    }
  })

  return (
    <group position={position} rotation={rotation}>
      <Slab width={width} height={height} radius={0.09} depth={0.07}>
        <meshStandardMaterial color="#16214c" metalness={0.55} roughness={0.34} />
      </Slab>
      <mesh position={[-width / 2 + 0.14, height / 2 - 0.1, 0.045]}>
        <circleGeometry args={[0.025, 16]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      <ContentLine x={-width / 2 + 0.1} y={height / 2 - 0.17} width={width * 0.38} color="#c8d3ff" opacity={0.55} />
      {geometryBars.map((bar) => (
        <mesh key={`${bar.x}-${bar.height}`} position={[bar.x, bar.y, 0.045]}>
          <boxGeometry args={[0.035, bar.height, 0.008]} />
          <meshBasicMaterial color={accent} transparent opacity={0.85} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, -height / 2 + 0.05, 0.045]}>
        <boxGeometry args={[width - 0.16, 0.008, 0.006]} />
        <meshBasicMaterial color="#2d3b6c" transparent opacity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

function HoppingSpark() {
  const group = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    const time = clock.elapsedTime
    const hop = Math.abs(Math.sin(time * 1.15))
    group.current.position.set(
      Math.sin(time * 0.55) * 1.55,
      -0.92 + hop * 0.58,
      Math.cos(time * 0.55) * 0.55 + 0.9,
    )
    group.current.rotation.x = time * 1.2
    group.current.rotation.y = time * 1.6
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color="#8fa4ff" emissive="#5f79ff" emissiveIntensity={0.6} metalness={0.4} roughness={0.3} />
      </mesh>
      <pointLight color="#6d8bff" intensity={0.8} distance={1.5} />
    </group>
  )
}

function createRandom(seed: number) {
  let state = seed

  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
}

function Particles({ count }: { count: number }) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)
    const random = createRandom(19)

    for (let index = 0; index < count; index += 1) {
      const radius = 1.4 + random() * 2.1
      const angle = random() * Math.PI * 2
      const height = (random() - 0.5) * 2.6

      values[index * 3] = Math.cos(angle) * radius
      values[index * 3 + 1] = height
      values[index * 3 + 2] = Math.sin(angle) * radius * 0.6
    }

    return values
  }, [count])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.024} color="#b7c4ff" transparent opacity={0.62} depthWrite={false} sizeAttenuation />
    </points>
  )
}

function Ecosystem() {
  const group = useRef<Group>(null)

  useFrame(({ pointer, clock, size }, delta) => {
    if (!group.current) return

    const time = clock.elapsedTime
    const compact = size.width < 640

    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, pointer.y * 0.1, 3.4, delta)
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, pointer.x * 0.24, 3.4, delta)
    group.current.position.y = Math.sin(time * 0.42) * 0.055
    group.current.scale.setScalar(compact ? 0.82 : 1.02)
  })

  return (
    <group ref={group}>
      <mesh rotation={[1.18, -0.34, 0.18]}>
        <torusGeometry args={[2.06, 0.008, 8, 180]} />
        <meshBasicMaterial color="#8398ff" transparent opacity={0.62} toneMapped={false} />
      </mesh>
      <mesh rotation={[1.34, 0.42, -0.16]}>
        <torusGeometry args={[2.56, 0.004, 6, 200]} />
        <meshBasicMaterial color="#4f6bff" transparent opacity={0.3} toneMapped={false} />
      </mesh>

      <BrowserWindow />
      <Phone />
      <MetricCard
        position={[-1.42, -0.66, 0.55]}
        rotation={[0.08, 0.24, -0.04]}
        width={0.92}
        height={0.62}
        accent="#7f95ff"
        bars={[0.12, 0.24, 0.18, 0.34, 0.28]}
      />
      <MetricCard
        position={[-1.28, 0.9, 0.18]}
        rotation={[0.12, 0.3, 0.05]}
        width={0.7}
        height={0.48}
        accent="#5f79ff"
        bars={[0.1, 0.16, 0.23, 0.19]}
      />
      <MetricCard
        position={[0.92, 0.92, -0.18]}
        rotation={[-0.08, -0.28, 0.04]}
        width={0.78}
        height={0.5}
        accent="#93a8ff"
        bars={[0.08, 0.15, 0.22, 0.3, 0.24]}
      />

      <HoppingSpark />
      <Particles count={24} />
    </group>
  )
}

export default function HeroScene({ active, onReady }: { active: boolean; onReady: () => void }) {
  const ready = useRef(false)

  return (
    <Canvas
      className="hero-canvas"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, 5.2], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'pan-y' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        if (!ready.current) {
          ready.current = true
          onReady()
        }
      }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-3, 2.5, 3]} intensity={12} color="#4f6bff" distance={9} />
      <pointLight position={[2.5, -2, 3]} intensity={9} color="#8b9fff" distance={8} />
      <Ecosystem />
    </Canvas>
  )
}
