import { useRef, useEffect, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, Text } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'

const NODES = [
  { id: 'react', label: 'REACT', position: [0, 1.8, 0], color: '#61dafb' },
  { id: 'node', label: 'NODE', position: [-2.2, -0.5, 1.2], color: '#68a063' },
  { id: 'postgres', label: 'POSTGRES', position: [2.2, -0.5, 1.2], color: '#336791' },
  { id: 'shopify', label: 'SHOPIFY', position: [-1.2, -2, -1], color: '#96bf48' },
  { id: 'api', label: 'API', position: [1.2, -2, -1], color: '#ff6b35' },
]

const CONNECTIONS = [
  ['react', 'node'],
  ['react', 'postgres'],
  ['react', 'shopify'],
  ['react', 'api'],
  ['node', 'postgres'],
  ['node', 'api'],
  ['postgres', 'api'],
  ['shopify', 'api'],
]

function Node({ node, index, isMobile, onHover, onLeave }) {
  const meshRef = useRef()
  const groupRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [mounted, setMounted] = useState(false)

  const material = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color(node.color),
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  }), [node.color])

  const glowMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color(node.color),
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
    side: THREE.BackSide,
  }), [node.color])

  useFrame((state, delta) => {
    if (!mounted) return
    const t = state.clock.getElapsedTime()
    const floatY = Math.sin(t * 1.2 + index * 1.5) * 0.08
    const floatX = Math.cos(t * 0.8 + index * 2) * 0.05
    if (groupRef.current) {
      groupRef.current.position.y = node.position[1] + floatY
      groupRef.current.position.x = node.position[0] + floatX
      groupRef.current.rotation.y = t * 0.15
    }
    if (meshRef.current) {
      const pulse = 1 + Math.sin(t * 2 + index) * 0.05
      meshRef.current.scale.setScalar(pulse)
    }
  })

  useEffect(() => {
    setMounted(true)
    const tl = gsap.timeline({ delay: index * 0.15 })
    tl.fromTo(groupRef.current.scale, { x: 0, y: 0, z: 0 }, { x: 1, y: 1, z: 1, duration: 0.6, ease: 'back.out(1.7)' })
    return () => tl.kill()
  }, [index])

  return (
    <group ref={groupRef} position={node.position} onPointerOver={() => { setHovered(true); onHover?.(node) }} onPointerOut={() => { setHovered(false); onLeave?.() }}>
      <mesh
        ref={meshRef}
        geometry={new THREE.IcosahedronGeometry(0.35, 2)}
        material={material}
        scale={mounted ? 1 : 0}
      />
      <mesh
        geometry={new THREE.IcosahedronGeometry(0.55, 2)}
        material={glowMaterial}
        scale={mounted ? 1 : 0}
      />
      <Html
        position={[0, -0.75, 0]}
        fullscreen
        distanceFactor={10}
        zIndexRange={[100, 100]}
        style={{
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          opacity: hovered ? 1 : 0.7,
          transition: 'opacity 0.2s ease',
        }}
      >
        <span style={{
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.1em',
          color: '#f3f4f6',
          textShadow: `0 0 8px ${node.color}, 0 0 16px ${node.color}`,
          whiteSpace: 'nowrap',
        }}>
          {node.label}
        </span>
      </Html>
    </group>
  )
}

function Connection({ start, end, progress, isMobile }) {
  const points = useMemo(() => {
    const startVec = new THREE.Vector3(...start)
    const endVec = new THREE.Vector3(...end)
    const midVec = new THREE.Vector3(
      (start[0] + end[0]) / 2,
      Math.max(start[1], end[1]) + 0.5,
      (start[2] + end[2]) / 2
    )
    const pts = []
    for (let i = 0; i <= 32; i++) {
      const t = i / 32
      const u = 1 - t
      const x = u * u * startVec.x + 2 * u * t * midVec.x + t * t * endVec.x
      const y = u * u * startVec.y + 2 * u * t * midVec.y + t * t * endVec.y
      const z = u * u * startVec.z + 2 * u * t * midVec.z + t * t * endVec.z
      pts.push(new THREE.Vector3(x, y, z))
    }
    return pts
  }, [start, end])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    return geo
  }, [points])

  return (
    <line
      geometry={geometry}
      material={new THREE.LineBasicMaterial({
        color: '#f59e0b',
        transparent: true,
        opacity: 0.4,
        linewidth: 2,
        depthWrite: false,
      })}
    />
  )
}

function PulsingConnection({ start, end, index }) {
  const progressRef = useRef(0)
  const [pulseProgress, setPulseProgress] = useState(0)

  useFrame((state, delta) => {
    progressRef.current += delta * 0.3
    if (progressRef.current > 1) progressRef.current = 0
    setPulseProgress(progressRef.current)
  })

  const points = useMemo(() => {
    const startVec = new THREE.Vector3(...start)
    const endVec = new THREE.Vector3(...end)
    const midVec = new THREE.Vector3(
      (start[0] + end[0]) / 2,
      Math.max(start[1], end[1]) + 0.5,
      (start[2] + end[2]) / 2
    )
    const pts = []
    for (let i = 0; i <= 64; i++) {
      const t = i / 64
      const u = 1 - t
      const x = u * u * startVec.x + 2 * u * t * midVec.x + t * t * endVec.x
      const y = u * u * startVec.y + 2 * u * t * midVec.y + t * t * endVec.y
      const z = u * u * startVec.z + 2 * u * t * midVec.z + t * t * endVec.z
      pts.push(new THREE.Vector3(x, y, z))
    }
    return pts
  }, [start, end])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    const distances = []
    let total = 0
    for (let i = 0; i < points.length - 1; i++) {
      total += points[i].distanceTo(points[i + 1])
      distances.push(total)
    }
    geo.setAttribute('distance', new THREE.Float32BufferAttribute(distances, 1))
    geo.setAttribute('totalLength', new THREE.Float32BufferAttribute(new Array(distances.length).fill(total), 1))
    return geo
  }, [points])

  const material = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float distance;
      attribute float totalLength;
      varying float vProgress;
      uniform float uProgress;
      uniform float uTotalLength;
      void main() {
        vProgress = distance / uTotalLength;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying float vProgress;
      uniform float uProgress;
      uniform vec3 uColor;
      void main() {
        float width = 0.08;
        float pulse = smoothstep(uProgress - width, uProgress, vProgress) - smoothstep(uProgress, uProgress + width, vProgress);
        float alpha = pulse * 0.9;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    uniforms: {
      uProgress: { value: 0 },
      uTotalLength: { value: 1 },
      uColor: { value: new THREE.Color('#f59e0b') },
    },
  }), [])

  useFrame(() => {
    material.uniforms.uProgress.value = pulseProgress
  })

  return <line geometry={geometry} material={material} />
}

function SystemGraphInner({ isMobile, reducedMotion }) {
  const { camera } = useThree()
  const mouseRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })
  const hoveredNodeRef = useRef(null)

  useFrame((state, delta) => {
    if (reducedMotion) return
    const t = state.clock.getElapsedTime()

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetRef.current.x * 0.3, delta * 2)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetRef.current.y * 0.2, delta * 2)
    camera.lookAt(0, 0, 0)

    if (!isMobile) {
      const rotationY = Math.sin(t * 0.15) * 0.12
      camera.position.x += Math.sin(rotationY) * 2.5
      camera.position.z = 3.8 + Math.cos(rotationY) * 0.4
    }
  })

  return (
    <group>
      <group rotation={reducedMotion ? [0, 0, 0] : [0.1, 0, 0]}>
        {CONNECTIONS.map(([startId, endId], i) => {
          const startNode = NODES.find(n => n.id === startId)
          const endNode = NODES.find(n => n.id === endId)
          return (
            <group key={`${startId}-${endId}-group`}>
              <Connection key={`${startId}-${endId}-static`} start={startNode.position} end={endNode.position} isMobile={isMobile} />
              <PulsingConnection key={`${startId}-${endId}-pulse`} start={startNode.position} end={endNode.position} index={i} />
            </group>
          )
        })}

        {NODES.map((node, i) => (
          <Node
            key={node.id}
            node={node}
            index={i}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            onHover={(n) => hoveredNodeRef.current = n}
            onLeave={() => hoveredNodeRef.current = null}
          />
        ))}
      </group>
    </group>
  )
}

function SystemGraphCanvas({ isMobile, reducedMotion }) {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      camera={{ position: [0, 0, 4], fov: isMobile ? 48 : 38, near: 0.1, far: 100 }}
      style={{ width: '100%', height: '100%', display: 'block', background: 'transparent' }}
      onPointerMove={isMobile || reducedMotion ? undefined : (e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        const y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      }}
    >
      <SystemGraphInner isMobile={isMobile} reducedMotion={reducedMotion} />
    </Canvas>
  )
}

export default function SystemGraph({ isMobile = false, reducedMotion = false, fallbackImage }) {
  if (isMobile && fallbackImage) {
    return (
      <div className="system-graph-fallback" style={{ width: '100%', height: '100%', minHeight: '320px' }}>
        <img
          src={fallbackImage}
          alt="System architecture diagram showing React, Node, PostgreSQL, Shopify, and API connected together"
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px', opacity: 0.8 }}
        />
      </div>
    )
  }

  return (
    <div className="system-graph-canvas" style={{ width: '100%', height: '100%', minHeight: '350px' }}>
      <SystemGraphCanvas isMobile={isMobile} reducedMotion={reducedMotion} />
    </div>
  )
}