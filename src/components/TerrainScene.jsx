import { Suspense, useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function AutoFitModel({ scrollPct }) {
  const { scene } = useGLTF('/models/terrain.glb')
  const groupRef  = useRef()
  const { camera } = useThree()

  useEffect(() => {
    // Compute actual bounding box of the loaded model
    const box    = new THREE.Box3().setFromObject(scene)
    const center = box.getCenter(new THREE.Vector3())
    const size   = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)

    // Position camera to fit model
    const fovRad   = (camera.fov * Math.PI) / 180
    const dist     = (maxDim / 2 / Math.tan(fovRad / 2)) * 1.6
    camera.position.set(center.x + dist * 0.4, center.y + dist * 0.35, center.z + dist)
    camera.lookAt(center)
    camera.near = dist / 100
    camera.far  = dist * 100
    camera.updateProjectionMatrix()

    // Centre the group at origin
    if (groupRef.current) {
      groupRef.current.position.set(-center.x, -center.y, -center.z)
    }
  }, [scene, camera])

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += 0.0006
    groupRef.current.rotation.x = scrollPct * 0.12
  })

  return (
    <group ref={groupRef}>
      <primitive object={scene}/>
    </group>
  )
}

function SceneLights() {
  return <>
    <ambientLight intensity={1.8} />
    <directionalLight position={[10, 20, 10]}  intensity={2.5} color="#ffffff" />
    <directionalLight position={[-8, 10, -8]}  intensity={1.0} color="#D4C84A" />
    <pointLight       position={[0,  5,  0]}   intensity={0.8} color="#D4C84A" />
  </>
}

function LoadingBox() {
  const meshRef = useRef()
  useFrame(s => { if (meshRef.current) meshRef.current.rotation.y = s.clock.elapsedTime })
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#D4C84A" wireframe />
    </mesh>
  )
}

export default function TerrainScene() {
  const wrapRef = useRef(null)
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const pct  = 1 - rect.bottom / (rect.height + window.innerHeight)
      setScrollPct(Math.max(0, Math.min(1, pct)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="terrain-wrap" ref={wrapRef}>
      <div className="terrain-canvas-bg" aria-hidden="true">
        <Canvas
          camera={{ fov: 50, near: 0.01, far: 100000 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <SceneLights />
          <Suspense fallback={<LoadingBox />}>
            <AutoFitModel scrollPct={scrollPct} />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 6}
          />
        </Canvas>
      </div>

      <div className="terrain-overlay" aria-hidden="true"/>

      <div className="terrain-content" data-animate>
        <p className="terrain-eyebrow">Explore the world</p>
        <h2 className="terrain-h">
          Every road<br/>
          on every map<br/>
          <span className="terrain-acc">is waiting.</span>
        </h2>
        <p className="terrain-sub">Drag to explore · scroll to ride</p>
      </div>
    </section>
  )
}

useGLTF.preload('/models/terrain.glb')
