import { useNavigate } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Bounds, Html } from '@react-three/drei'
import { Suspense } from 'react'
import festival from '../assets/festival.png'
import attire from '../assets/attire.jpg'
import sumazau from '../assets/sumazau2.jpg'
import mipulos from '../assets/mipulos.jpg'
import PageLayout from '../components/PageLayout'
import '../App.css'

function Model() {
  const { scene } = useGLTF('/kaamatan.glb')
  return <primitive object={scene} scale={0.5} position={[0, -2, 0]} />
}

function ModelLoader() {
  return (
    <Html center>
      <span className="loading loading-spinner loading-lg text-[#3B4A2F]" />
    </Html>
  )
}

const EXPLORE_PREVIEW = [
  { title: 'Traditional Attire', desc: 'Discover Kadazan-Dusun costumes in a virtual fitting room.', image: attire, path: '/traditional', badge: 'Interactive' },
  { title: 'Traditional Dance', desc: 'Learn about the graceful Sumazau dance of Kaamatan.', image: sumazau, path: '/sumazau', badge: 'Culture' },
  { title: 'Food', desc: 'Taste the story behind Hinava and festival dishes.', image: '/hinafa.jfif', path: '/hinava', badge: 'Quiz' },
  { title: 'Sports', desc: 'Experience Mipulos, a beloved Kaamatan arm-wrestling game.', image: mipulos, path: '/huminodun', badge: 'Game' },
]

const JOURNEY_STEPS = [
  { label: 'Explore', desc: 'Discover the festival' },
  { label: 'Learn', desc: 'Read cultural stories' },
  { label: 'Interact', desc: 'Try games & 3D' },
  { label: 'Meet', desc: 'Know the creators' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <PageLayout>
      <section className="relative z-10 flex min-h-[calc(100vh-4rem)] justify-center pb-16 pt-8">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${festival})` }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-black/10 to-[#F7F5EF]/80" />

        <div className="site-container relative z-10 flex flex-col items-center py-8 text-center">
          <div className="badge badge-outline border-amber-200 bg-white/90 text-amber-900">Sabah, Malaysia</div>
          <h1
            className="kaamatan-title m-0 mt-4 text-5xl font-extrabold sm:text-6xl lg:text-7xl"
            style={{
              color: '#FFF8F0',
              textShadow: '0 2px 4px rgba(0,0,0,0.55), 0 4px 24px rgba(0,0,0,0.35), 0 0 1px rgba(0,0,0,0.8)',
            }}
          >
            Kaamatan Cultural Festival
          </h1>

          <div className="mt-10 flex w-full justify-center">
            <div className="h-[250px] w-full max-w-[900px] sm:h-[350px] lg:h-[450px]">
              <Canvas camera={{ position: [1, 1, 7], fov: 40 }}>
                <ambientLight intensity={0.8} />
                <directionalLight position={[5, 5, 3]} intensity={1} />
                <Suspense fallback={<ModelLoader />}>
                  <Bounds fit clip margin={1}>
                    <Model />
                  </Bounds>
                </Suspense>
                <OrbitControls enableZoom={false} />
              </Canvas>
            </div>
          </div>

          <p className="mt-8 max-w-3xl rounded-2xl bg-white/85 px-6 py-4 text-base font-medium leading-relaxed text-neutral-800 shadow-sm backdrop-blur-sm sm:text-lg">
            Kaamatan is the annual harvest festival celebrated by the Kadazan-Dusun community.
            It honors the spirit of rice, commemorates the sacrifice of Huminodun, and brings
            people together through dance, food, music, and traditional games.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button type="button" onClick={() => navigate('/explore')} className="btn btn-primary rounded-full px-8">
              Start Exploring
            </button>
            <button type="button" onClick={() => navigate('/sulam')} className="btn btn-outline rounded-full border-[#3B4A2F] px-8 text-[#3B4A2F]">
              Meet the Creators
            </button>
          </div>
        </div>
      </section>

      <section className="site-section bg-white">
        <div className="site-container">
          <div className="mb-10 text-center">
            <p className="site-eyebrow">Your journey</p>
            <h2 className="site-heading mt-3">How to Experience Kaamatan</h2>
          </div>
          <ul className="steps steps-vertical w-full lg:steps-horizontal">
            {JOURNEY_STEPS.map((step, i) => (
              <li key={step.label} className={`step ${i === 0 ? 'step-primary' : ''}`}>
                <div className="text-left">
                  <p className="font-bold text-[#3B4A2F]">{step.label}</p>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="mb-12 text-center">
            <p className="site-eyebrow">What you can explore</p>
            <h2 className="site-heading mt-3">Discover Kaamatan Heritage</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_PREVIEW.map((item) => (
              <div
                key={item.path}
                className="card group cursor-pointer bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                onClick={() => navigate(item.path)}
                onKeyDown={(e) => e.key === 'Enter' && navigate(item.path)}
                role="button"
                tabIndex={0}
              >
                <figure className="relative aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  <span className="badge badge-primary absolute right-3 top-3">{item.badge}</span>
                </figure>
                <div className="card-body p-5">
                  <h3 className="card-title text-[#3B4A2F]">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                  <div className="card-actions mt-2 justify-end">
                    <span className="text-sm font-semibold text-emerald-700">Learn more →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
