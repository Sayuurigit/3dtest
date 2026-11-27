import React, { Suspense, useEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, Center } from '@react-three/drei'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Topo da home inteiro: foto do prédio + faixas azuis + brilho dourado (iguais ao site) e o 3D por cima.
// Assim o 3D parece estar "sem fundo", girando direto sobre a foto.
const URL_GLB = 'https://cdn.jsdelivr.net/gh/Sayuurigit/3dtest@main/cena-jornal-e-celular.glb'
const FOTO_TOPO =
  'https://storage.helloreaddy.io/project_files/71369f76-ea2e-49c5-baee-5b37a6a41e5a/a10da7f2-9f3f-57dd-889e-6dd62da69b1f_compressed_307b821b-6924-48e9-8916-da5cb36a532f.png'

// Posição e tamanho da área do 3D dentro do topo (ajuste aqui se precisar)
const AREA_3D = { right: '6%', top: '50%', width: '44%', height: '62%' }

const AZUL = '9, 47, 86' // primary-950
const DOURADO = '188, 149, 90' // accent-500

function Ambiente() {
  const { gl, scene } = useThree()
  useEffect(() => {
    gl.setClearColor(0x000000, 0)
    gl.toneMappingExposure = 0.85
    scene.background = null
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    return () => { env.dispose(); pmrem.dispose() }
  }, [gl, scene])
  return null
}

function Modelo() {
  const { scene } = useGLTF(URL_GLB)
  return <primitive object={scene} />
}

export default function App() {
  useEffect(() => {
    ;[document.documentElement, document.body, document.getElementById('root')].forEach((el) => {
      if (!el) return
      el.style.margin = '0'
      el.style.height = '100%'
      el.style.overflow = 'hidden'
      el.style.background = `rgb(${AZUL})`
    })
  }, [])

  const camada: React.CSSProperties = { position: 'absolute', inset: 0 }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: `rgb(${AZUL})` }}>
      {/* Foto do prédio */}
      <img
        src={FOTO_TOPO}
        alt=""
        style={{ ...camada, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center bottom' }}
      />
      {/* Faixas azuis iguais às do site */}
      <div style={{ ...camada, background: `linear-gradient(to right, rgba(${AZUL},0.95), rgba(${AZUL},0.8), rgba(${AZUL},0.5))` }} />
      <div style={{ ...camada, background: `linear-gradient(to top, rgb(${AZUL}), rgba(${AZUL},0.1), rgba(${AZUL},0.55))` }} />
      {/* Brilho dourado suave à esquerda */}
      <div
        style={{
          position: 'absolute', top: '33%', left: '-5%', width: '55%', height: '60%', borderRadius: '50%',
          filter: 'blur(48px)', opacity: 0.7,
          background: `radial-gradient(circle, rgba(${DOURADO},0.28), rgba(0,0,0,0) 68%)`,
        }}
      />

      {/* 3D que gira com o mouse */}
      <div
        style={{
          position: 'absolute', right: AREA_3D.right, top: AREA_3D.top, width: AREA_3D.width, height: AREA_3D.height,
          transform: 'translateY(-50%)', cursor: 'grab',
        }}
      >
        <Canvas
          camera={{ position: [0, 0.05, 0.8], fov: 32 }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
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
    </div>
  )
}

useGLTF.preload(URL_GLB)
