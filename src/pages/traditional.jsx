import { useEffect, useMemo, useRef, useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, ContactShadows, Environment, Fisheye } from '@react-three/drei'
import * as THREE from 'three'
import BentPlane from '../components/BentPlane'
import PageLayout from '../components/PageLayout'
import bajuData from '../data/bajuData'
import '../App.css'

function applySceneMaterials(object, { roughness = 0.5, metalness = 0.05, color } = {}) {
  object.traverse((child) => {
    if (!child.isMesh) return

    child.castShadow = true
    child.receiveShadow = true

    const materials = Array.isArray(child.material) ? child.material : [child.material]
    materials.forEach((material) => {
      if (!material) return
      material.roughness = roughness
      material.metalness = metalness
      if (color) material.color.set(color)
      material.needsUpdate = true
    })
  })
}

// --- Fitting room layout (tweak these after first preview) ---
const RACK_POSITION = [0, 1.3, 0.3]
const RACK_SCALE = 1
const RACK_ROTATION = [0, 0, 0]

const SOFA_POSITION = [-2.1, 0.55, 0.15]
const SOFA_SCALE = 1
const SOFA_ROTATION = [0, Math.PI / 2, 0]

const MIRROR_POSITION = [1.8, 0.8, 0.35]
const MIRROR_SCALE = 1
const MIRROR_ROTATION = [0, -Math.PI / 6, 0]

const BAJU_SPACING = 0.7
const BAJU_SCALE = 0.8
const BAJU_HOVER_SCALE = 1.05
const BAJU_Y_OFFSET = 1.4
const BAJU_Z_OFFSET = 0.5

const FISHEYE_ZOOM = 0.3
const FISHEYE_RESOLUTION = 1024
const FISHEYE_SEGMENTS = 96

const PICKUP_SOUND = '/sound/freesound_community-item-pick-up-38258.mp3'

bajuData.forEach((baju) => useGLTF.preload(baju.modelPath))
useGLTF.preload('/models/rack.glb')
useGLTF.preload('/models/sofa.glb')
useGLTF.preload('/models/Mirror.glb')

function Room() {
  return (
    <group>
      <BentPlane
        width={6}
        height={4}
        curvature={0.4}
        axis="x"
        color="#e8927c"
        position={[0, 2, -2]}
      />
      <BentPlane
        width={4}
        height={4}
        curvature={0.3}
        axis="x"
        color="#e0ed8a"
        position={[-3, 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
      />
      <BentPlane
        width={6}
        height={4.5}
        curvature={0.25}
        axis="x"
        color="#f9d9c3"
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
      <mesh position={[0, 3.0, -1.75]}>
        <planeGeometry args={[2.3, 0.7]} />
        <meshStandardMaterial color="#fff5f0" roughness={0.5} metalness={0} />
      </mesh>
      <mesh position={[0, 2.3, -1.75]}>
        <planeGeometry args={[1.5, 0.22]} />
        <meshStandardMaterial color="#ffe0d1" roughness={0.5} metalness={0} />
      </mesh>
    </group>
  )
}

function ClothingRack() {
  const { scene } = useGLTF('/models/rack.glb')
  const rack = useMemo(() => {
    const clone = scene.clone()
    applySceneMaterials(clone, {
      roughness: 0.4,
      metalness: 0.1,
      color: '#e8b98a',
    })
    return clone
  }, [scene])

  return (
    <primitive
      object={rack}
      position={RACK_POSITION}
      rotation={RACK_ROTATION}
      scale={RACK_SCALE}
    />
  )
}

function Sofa() {
  const { scene } = useGLTF('/models/sofa.glb')
  const sofa = useMemo(() => {
    const clone = scene.clone()
    applySceneMaterials(clone, {
      roughness: 0.55,
      metalness: 0.05,
    })
    return clone
  }, [scene])

  return (
    <primitive
      object={sofa}
      position={SOFA_POSITION}
      rotation={SOFA_ROTATION}
      scale={SOFA_SCALE}
    />
  )
}

function Mirror() {
  const { scene } = useGLTF('/models/Mirror.glb')
  const mirror = useMemo(() => {
    const clone = scene.clone()
    applySceneMaterials(clone, {
      roughness: 0.15,
      metalness: 0.85,
    })
    return clone
  }, [scene])

  return (
    <primitive
      object={mirror}
      position={MIRROR_POSITION}
      rotation={MIRROR_ROTATION}
      scale={MIRROR_SCALE}
    />
  )
}

function ClickableBaju({ baju, index, total, onSelect }) {
  const [hovered, setHovered] = useState(false)
  const { scene } = useGLTF(baju.modelPath)
  const model = useMemo(() => {
    const clone = scene.clone()
    applySceneMaterials(clone, { roughness: 0.5, metalness: 0.05 })
    return clone
  }, [scene])

  const x = (index - (total - 1) / 2) * BAJU_SPACING
  const scale = hovered ? BAJU_SCALE * BAJU_HOVER_SCALE : BAJU_SCALE

  return (
    <group
      position={[x, BAJU_Y_OFFSET, BAJU_Z_OFFSET]}
      scale={scale}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
        setHovered(true)
      }}
      onPointerOut={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'default'
        setHovered(false)
      }}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(baju)
      }}
    >
      <primitive object={model} castShadow receiveShadow />
    </group>
  )
}

function FittingRoom({ items, onSelect }) {
  return (
    <group>
      <Sofa />
      <ClothingRack />
      <Mirror />
      {items.map((baju, index) => (
        <ClickableBaju
          key={baju.id}
          baju={baju}
          index={index}
          total={items.length}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

function Scene({ items, onSelect }) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 2.2, 5.2], fov: 34 }}
      dpr={[1, 2]}
      gl={{
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace
        gl.setClearColor('#f9d9c3')
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <Fisheye zoom={FISHEYE_ZOOM} resolution={FISHEYE_RESOLUTION} segments={FISHEYE_SEGMENTS}>
        <color attach="background" args={['#f9d9c3']} />
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={2.2}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <directionalLight
          position={[-5, 4, -3]}
          intensity={0.6}
          color="#ffe8d6"
        />

        <group scale={1.12}>
          <Room />
          <Suspense fallback={null}>
            <Environment preset="city" environmentIntensity={0.8} />
            <FittingRoom onSelect={onSelect} items={items} />
          </Suspense>

          <ContactShadows position={[0, -0.01, 0]} opacity={0.5} blur={2.5} far={10} />
        </group>
      </Fisheye>

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        target={[0, 1.2, 0]}
        minDistance={3.8}
        maxDistance={5.6}
        minPolarAngle={0.9}
        maxPolarAngle={1.45}
      />
    </Canvas>
  )
}

function BajuInfoModal({ selectedBaju, onClose }) {
  if (!selectedBaju) return null

  return (
    <dialog className="modal modal-open">
      <div className="baju-info-modal modal-box max-h-[90vh] max-w-md overflow-y-auto border border-neutral-200 bg-[#FFFBF5] p-0 [color-scheme:light]">
        <div className="h-1.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400" />
        <div className="p-6">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3 text-[#1F2937] hover:bg-neutral-200"
            aria-label="Close"
          >
            ✕
          </button>

          <figure className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
            <img src={selectedBaju.image} alt={selectedBaju.name} className="w-full object-cover" />
          </figure>

          <div className="mt-5">
            <span className="baju-modal-subtitle badge border-emerald-700 bg-emerald-100 font-bold text-emerald-900">
              {selectedBaju.subtitle}
            </span>
            <h2 className="baju-modal-name mt-3 text-2xl font-extrabold leading-tight" style={{ color: '#7f1d1d' }}>
              {selectedBaju.name}
            </h2>
          </div>

          <div className="info-content-box mt-4">
            <p className="baju-modal-body text-[15px] font-semibold leading-relaxed" style={{ color: '#374151' }}>
              {selectedBaju.description}
            </p>
          </div>

          <div className="mt-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#1a120c' }}>Details</p>
            {selectedBaju.details.map((detail) => (
              <div key={detail.label} className="info-content-box">
                <h3 className="text-sm font-extrabold uppercase tracking-wide" style={{ color: '#1a120c' }}>
                  {detail.label}
                </h3>
                <p className="baju-modal-body mt-2 text-[15px] font-semibold leading-relaxed" style={{ color: '#374151' }}>
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onClose}>close</button>
      </form>
    </dialog>
  )
}

export default function Traditional() {
  const [selectedBaju, setSelectedBaju] = useState(null)
  const [filter, setFilter] = useState('all')
  const pickupSoundRef = useRef(null)

  const filteredBaju = useMemo(() => {
    if (filter === 'female') return bajuData.filter((b) => b.subtitle.includes('Female'))
    if (filter === 'male') return bajuData.filter((b) => b.subtitle.includes('Male'))
    return bajuData
  }, [filter])

  useEffect(() => {
    const audio = new Audio(PICKUP_SOUND)
    audio.preload = 'auto'
    audio.volume = 0.65
    pickupSoundRef.current = audio

    return () => {
      audio.pause()
      pickupSoundRef.current = null
    }
  }, [])

  const handleSelectBaju = (baju) => {
    const audio = pickupSoundRef.current
    if (audio) {
      audio.currentTime = 0
      audio.play().catch(() => {})
    }
    setSelectedBaju(baju)
  }

  return (
    <PageLayout className="bg-white">
      <section className="site-section bg-white text-neutral-800">
        <div className="site-container max-w-5xl">
          <div className="flex flex-col items-stretch gap-10">

            <header className="w-full space-y-4 text-center lg:text-left">
              <p className="site-eyebrow">Virtual Fitting Room</p>
              <div className="space-y-2">
                <h1
                  className="traditional-title m-0 font-['Playfair_Display',Georgia,serif] text-4xl font-semibold italic leading-tight tracking-wide sm:text-5xl lg:text-6xl"
                  style={{ color: '#c41e3a' }}
                >
                  Traditional Attire
                </h1>
                <div className="mx-auto h-0.5 w-16 rounded-full bg-gradient-to-r from-transparent via-[#dc2626] to-transparent lg:mx-0" />
              </div>
              <p className="site-subtext mx-auto max-w-2xl lg:mx-0">
                Explore Kadazan-Dusun ceremonial costumes from different communities.
                Hover over a garment to preview it, then click to read about its materials,
                accessories, and cultural meaning.
              </p>
            </header>

            <div role="tablist" className="tabs tabs-boxed mx-auto w-fit bg-neutral-100 p-1 lg:mx-0">
              {[
                { id: 'all', label: 'All' },
                { id: 'female', label: 'Female' },
                { id: 'male', label: 'Male' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  className={`tab rounded-lg px-5 ${filter === tab.id ? 'tab-active bg-[#c41e3a] text-white' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative mx-auto w-full max-w-3xl lg:mx-0">
              <div className="w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg touch-none">
                <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-4 py-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-neutral-600">
                    Drag to explore · Click a garment for details
                  </span>
                  <span className="badge badge-sm badge-outline">{filteredBaju.length} items</span>
                </div>
                <div className="h-[240px] w-full sm:h-[320px] lg:h-[380px]">
                  <Scene items={filteredBaju} onSelect={handleSelectBaju} />
                </div>
              </div>
              <BajuInfoModal selectedBaju={selectedBaju} onClose={() => setSelectedBaju(null)} />
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-neutral-200 pt-8 sm:grid-cols-3">
              <div className="info-content-box">
                <h3 className="text-base">How to explore</h3>
                <p className="mt-2">Drag to look around, then click any baju on the rack.</p>
              </div>
              <div className="info-content-box">
                <h3 className="text-base">Filter costumes</h3>
                <p className="mt-2">Use the tabs above to view all, female, or male attire.</p>
              </div>
              <div className="info-content-box">
                <h3 className="text-base">Cultural context</h3>
                <p className="mt-2">Attire is worn during Kaamatan to honor heritage and celebration.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
