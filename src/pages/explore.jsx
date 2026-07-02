import { useState } from 'react'
import attire from '../assets/attire.jpg'
import sumazau from '../assets/sumazau2.jpg'
import mipulos from '../assets/mipulos.jpg'
import sum from '../assets/sumazau.jpg'
import { useNavigate } from 'react-router-dom'
import PageLayout from '../components/PageLayout'
import '../App.css'

const GALLERY_ITEMS = [
  { title: 'Traditional Attire', teaser: 'Explore Kadazan-Dusun costumes in an interactive virtual fitting room.', image: attire, path: '/traditional', alt: 'Kadazan-Dusun traditional attire', badge: '3D' },
  { title: 'Traditional Dance', teaser: 'Discover the Sumazau dance and its graceful bird-like movements.', image: sumazau, path: '/sumazau', alt: 'Sumazau traditional dance performance', badge: 'Culture' },
  { title: 'Food', teaser: 'Learn about Hinava and the flavors served during Kaamatan.', image: '/hinafa.jfif', path: '/hinava', alt: 'Hinava traditional dish', badge: 'Quiz' },
  { title: 'Sports', teaser: 'Try Mipulos, the arm-wrestling game played at the festival.', image: mipulos, path: '/huminodun', alt: 'Mipulos traditional arm wrestling', badge: 'Game' },
]

const LEGEND_ITEMS = [
  { title: 'The Legend of Huminodun', content: 'Huminodun was a noble maiden who sacrificed herself to save her people from famine. Her spirit gave rise to rice, making her a symbol of sacrifice, prosperity, and gratitude.' },
  { title: 'Harvest Celebration', content: 'Kaamatan is observed to give thanks for a bountiful rice harvest. Communities gather to honor the spirit of rice and celebrate unity.' },
  { title: 'Cultural Performances', content: 'The festival features Sumazau dance, traditional music with gongs, ceremonial attire, and community games that showcase Kadazan-Dusun heritage.' },
]

export default function Explore() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <PageLayout>
      <section
        className="relative flex h-[420px] items-center justify-center bg-cover bg-center sm:h-[500px]"
        style={{ backgroundImage: `url(${sum})` }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="site-container relative z-10 text-center text-white">
          <div className="badge badge-outline border-white/50 text-white">Cultural Journey</div>
          <h1 className="page-hero-title mt-4 text-5xl font-bold !text-white sm:text-6xl">Explore Kaamatan</h1>
          <p
            className="mx-auto mt-4 max-w-2xl text-lg text-white/90"
            style={{ position: 'absolute', left: '68px', top: '105px' }}
          >
            A guided look at the traditions, stories, and celebrations of the harvest festival.
          </p>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container max-w-5xl">
          <div role="tablist" className="tabs tabs-boxed mx-auto mb-10 w-fit bg-[#E8E3D8] p-1">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'legend', label: 'Legend' },
              { id: 'highlights', label: 'Highlights' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                className={`tab rounded-lg px-6 font-medium transition ${
                  activeTab === tab.id
                    ? 'tab-active bg-[#3B4A2F] text-white'
                    : 'bg-transparent text-[#5B4636] hover:bg-[#F5EFE4] hover:text-[#3B4A2F]'
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="site-heading">About the Festival</h2>
              <p className="site-subtext mt-6">
                The Kaamatan Festival is a traditional harvest celebration observed by the Kadazan-Dusun
                community in Sabah, Malaysia, to give thanks for a bountiful rice harvest.
              </p>
              <div className="alert alert-info mt-6 bg-emerald-50 text-emerald-900">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>Tip: Use the tabs above to explore the Huminodun legend and festival highlights.</span>
              </div>
            </div>
          )}

          {activeTab === 'legend' && (
            <div className="space-y-2">
              {LEGEND_ITEMS.map((item, i) => (
                <div key={item.title} className="collapse collapse-arrow border border-neutral-200 bg-[#FFFBF5]">
                  <input type="radio" name="legend-accordion" defaultChecked={i === 0} />
                  <div className="collapse-title font-bold text-[#1F2937]">{item.title}</div>
                  <div className="collapse-content">
                    <p className="pb-4 text-[15px] font-medium leading-relaxed text-[#374151]">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'highlights' && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.path}
                  className="card card-side cursor-pointer bg-white shadow-md transition hover:shadow-lg"
                  onClick={() => navigate(item.path)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && navigate(item.path)}
                >
                  <figure className="w-32 shrink-0">
                    <img src={item.image} alt={item.alt} className="h-full w-full object-cover" />
                  </figure>
                  <div className="card-body p-4">
                    <div className="flex items-center gap-2">
                      <h3 className="card-title text-base text-[#3B4A2F]">{item.title}</h3>
                      <span className="badge badge-sm badge-primary">{item.badge}</span>
                    </div>
                    <p className="text-sm text-gray-600">{item.teaser}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="site-section bg-white pb-20 pt-0">
        <div className="site-container">
          <div className="mb-10 text-center">
            <p className="site-eyebrow">Choose a section</p>
            <h2 className="site-heading mt-3">Festival Highlights</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.path}
                className="card group cursor-pointer bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                onClick={() => navigate(item.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigate(item.path)}
              >
                <figure className="relative aspect-square overflow-hidden">
                  <img src={item.image} alt={item.alt} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  <span className="badge badge-primary absolute right-3 top-3">{item.badge}</span>
                </figure>
                <div className="card-body p-5">
                  <h3 className="card-title text-base text-[#3B4A2F]">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.teaser}</p>
                  <div className="card-actions mt-2 justify-end">
                    <button type="button" className="btn btn-ghost btn-sm text-emerald-700">Enter →</button>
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
