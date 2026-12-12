import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import { useRef } from 'react'

const LIME = '#C8FF2E'

function Scene() {
  const group = useRef()
  const shell = useRef()
  const rings = useRef()
  const knot = useRef()

  useFrame(({ pointer }, dt) => {
    group.current.rotation.y += (pointer.x * 0.6 - group.current.rotation.y) * 0.05
    group.current.rotation.x += (-pointer.y * 0.4 - group.current.rotation.x) * 0.05
    shell.current.rotation.y += dt * 0.15
    shell.current.rotation.x += dt * 0.08
    rings.current.rotation.z += dt * 0.3
    rings.current.rotation.x += dt * 0.12
    knot.current.rotation.x += dt * 0.7
    knot.current.rotation.y += dt * 0.5
  })

  return (
    <group ref={group}>
      {/* black chrome core */}
      <Float speed={2} floatIntensity={1} rotationIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[1.6, 16]} />
          <MeshDistortMaterial
            color="#0d0d0f"
            metalness={1}
            roughness={0.12}
            distort={0.42}
            speed={1.8}
            envMapIntensity={1.3}
          />
        </mesh>
      </Float>

      {/* wire shell */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[2.3, 2]} />
        <meshBasicMaterial color={LIME} wireframe transparent opacity={0.3} />
      </mesh>

      {/* orbit rings */}
      <group ref={rings}>
        <mesh rotation={[Math.PI / 2.3, 0, 0]}>
          <torusGeometry args={[2.7, 0.018, 16, 180]} />
          <meshBasicMaterial color={LIME} />
        </mesh>
        <mesh rotation={[Math.PI / 3.2, 0.8, 0]}>
          <torusGeometry args={[3, 0.012, 16, 180]} />
          <meshBasicMaterial color="#EDE9E0" />
        </mesh>
      </group>

      {/* satellites */}
      <Float speed={3} floatIntensity={2}>
        <mesh ref={knot} position={[2.4, 1.7, 0.5]} scale={0.3}>
          <torusKnotGeometry args={[1, 0.35, 128, 16]} />
          <meshStandardMaterial color={LIME} metalness={0.9} roughness={0.2} />
        </mesh>
      </Float>

      <Float speed={2.5} floatIntensity={2}>
        <mesh position={[-2.5, -1.6, 0.8]} scale={0.42}>
          <octahedronGeometry args={[1]} />
          <meshBasicMaterial color="#EDE9E0" wireframe />
        </mesh>
      </Float>

      <Float speed={2} floatIntensity={2.5}>
        <mesh position={[-2.2, 2.1, -0.5]} scale={0.26}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.05} />
        </mesh>
      </Float>

      <Sparkles count={70} scale={[7, 7, 4]} size={3} speed={0.4} color={LIME} />
    </group>
  )
}

export default function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.3} />
      <pointLight position={[-4, 2, 3]} intensity={40} color={LIME} />
      <pointLight position={[4, -2, 3]} intensity={20} color="#ffffff" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={6} position={[-5, 2, -1]} scale={[8, 4, 1]} color={LIME} />
        <Lightformer form="rect" intensity={4} position={[5, 3, 2]} scale={[6, 3, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={4} position={[0, -4, 3]} scale={6} color="#EDE9E0" />
        <Lightformer form="rect" intensity={2} position={[0, 5, -4]} scale={[10, 2, 1]} color="#ffffff" />
      </Environment>
      <Scene />
    </Canvas>
  )
}