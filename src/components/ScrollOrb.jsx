import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function EnergyOrb() {
  const orbGroup = useRef()
  const coreMesh = useRef()
  const ring1 = useRef()
  const ring2 = useRef()
  const particlesRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    if (coreMesh.current) {
      coreMesh.current.rotation.y = t * 0.4
      coreMesh.current.rotation.x = t * 0.2
      const pulse = 1 + Math.sin(t * 2) * 0.08
      coreMesh.current.scale.setScalar(pulse)
    }

    if (ring1.current) {
      ring1.current.rotation.z = t * 0.5
      ring1.current.rotation.x = t * 0.3
    }

    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.4
      ring2.current.rotation.y = t * 0.6
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.1
    }
  })

  useEffect(() => {
    const group = orbGroup.current
    if (!group) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#main-content',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
      },
    })

    // Smooth floating journey across hero & sections
    tl.to(group.position, { x: -2.0, y: -0.6, z: -0.5, ease: 'power2.inOut' })
      .to(group.position, { x: 0, y: 0.8, z: 0.5, ease: 'power2.inOut' })
      .to(group.position, { x: 2.2, y: -0.3, z: -0.2, ease: 'power2.inOut' })
      .to(group.position, { x: 0, y: -0.5, z: -1.0, ease: 'power2.inOut' })
      .to(group.scale, { x: 0.4, y: 0.4, z: 0.4, ease: 'power2.inOut' })

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  const particleCount = 180
  const positions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(Math.random() * 2 - 1)
    const r = 1.2 + Math.random() * 0.8
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = r * Math.cos(phi)
  }

  return (
    <group ref={orbGroup} position={[2.0, 0.2, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* Outer Glowing Energy Shell */}
      <mesh ref={coreMesh}>
        <icosahedronGeometry args={[0.85, 3]} />
        <meshBasicMaterial
          color="#10b981"
          wireframe
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rotating Ring 1 */}
      <mesh ref={ring1}>
        <torusGeometry args={[1.25, 0.015, 16, 100]} />
        <meshBasicMaterial
          color="#10b981"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rotating Ring 2 */}
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.5, 0.012, 16, 100]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Particle Dust Cloud */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#34d399"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

export default function ScrollOrb() {
  return (
    <div 
      className="scroll-orb-canvas" 
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        style={{ width: '100%', height: '100%' }}
      >
        <EnergyOrb />
      </Canvas>
    </div>
  )
}
