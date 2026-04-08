import { Canvas } from '@react-three/fiber'
import { Stars, Float, CameraShake } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

function AbstractGeometry() {
  const icoRef = useRef()
  const tetras = useMemo(() => Array(6).fill(0).map(() => ({
    position: [
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 10 - 2
    ],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0]
  })), [])

  return (
    <group ref={icoRef}>
      {/* Wireframe Spheres */}
      {Array(5).fill().map((_, i) => (
        <Float key={`sphere-${i}`} speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <mesh 
            position={[
              (Math.random() - 0.5) * 20,
              (Math.random() - 0.5) * 20,
              (Math.random() - 0.5) * 10
            ]}
          >
            <icosahedronGeometry args={[1.5, 1]} />
            <meshBasicMaterial color="#FFD700" wireframe transparent opacity={0.15} />
          </mesh>
        </Float>
      ))}

      {/* Minimalism Tetras */}
      {tetras.map((t, i) => (
        <Float key={`tetra-${i}`} speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
           <mesh position={t.position} rotation={t.rotation}>
            <tetrahedronGeometry args={[1.2, 0]} />
            <meshBasicMaterial color="#FFD700" wireframe transparent opacity={0.15} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

export default function BackgroundScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 75 }}
      style={{
        width: '100vw',
        height: '100vh',
      }}
      gl={{ alpha: true, antialias: true }}
    >
      <fog attach="fog" args={['#0a0a0a', 5, 25]} />
      
      {/* Soft glowing particles taking depth */}
      <Stars 
        radius={50} 
        depth={20} 
        count={2500} 
        factor={3} 
        saturation={0} 
        fade 
        speed={1} 
      />

      <AbstractGeometry />

      {/* Enhances premium mouse parallax and float */}
      <CameraShake 
        maxYaw={0.05} 
        maxPitch={0.05} 
        maxRoll={0.05} 
        yawFrequency={0.1} 
        pitchFrequency={0.1} 
        rollFrequency={0.1} 
      />
    </Canvas>
  )
}
