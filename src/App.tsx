import React, { Suspense, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, Center } from '@react-three/drei'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Modelo 3D publicado neste mesmo repositório (via jsDelivr)
const URL_GLB = 'https://cdn.jsdelivr.net/gh/Sayuurigit/3dtest@main/cena-jornal-e-celular.glb'

function Ambiente() {
  const { gl, scene } = useThree()
  useEffect(() => {
    gl.setClearColor(0x000000, 0) // fundo transparente
    gl.toneMappingExposure = 0.8 // um pouco mais escuro: texto do jornal mais nítido
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.background = null
    return () => { env.dispose(); pmrem.dispose() }
  }, [gl, scene])
  return null
}

function Modelo() {
  const { scene } = useGLTF(URL_GLB)
  return <primitive object={scene} />
}

export default function App() {
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'hidden', background: 'transparent', cursor: 'grab' }}>
      <Canvas
        camera={{ position: [0, 0.05, 0.8], fov: 32 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, premultipliedAlpha: false }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <Ambiente />
        <ambientLight intensity={0.25} />
        <directionalLight position={[-1, 2, 2]} intensity={0.7} />
        <Suspense fallback={null}>
          <Center>
            <Modelo />
          </Center>
        </Suspense>
        {/* Segure e arraste para girar 360°; gira sozinho quando ninguém mexe */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1.2}
          minPolarAngle={Math.PI * 0.14}
          maxPolarAngle={Math.PI * 0.86}
        />
      </Canvas>
    </div>
  )
}

useGLTF.preload(URL_GLB)
