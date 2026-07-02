import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import sumazauHeroBg from '../../assets/sumazau.jpg'
import SumazauVideoModal from './SumazauVideoModal'
import '../../App.css'

export default function SumazauHero() {
  const [videoOpen, setVideoOpen] = useState(false)

  const scrollToQuiz = () => {
    document.getElementById('sumazau-quiz')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <section id="sumazau-home" className="site-section">
        <div className="site-container grid items-center gap-10 md:grid-cols-2">
          <div className="card border border-neutral-200 bg-[#F0F4EC] shadow-sm">
            <div className="card-body">
              <div className="badge badge-outline border-[#4A5F3F] text-[#4A5F3F]">
                Traditional Dance
              </div>
              <h1 className="kaamatan-title page-hero-title mt-2 text-5xl font-bold !text-[#3B4A2F] sm:text-6xl">
                Sumazau
              </h1>
              <p className="site-subtext">
                Discover the beauty of Sabah&apos;s traditional Sumazau dance, a cultural performance
                that symbolizes harmony, gratitude, and unity among the Kadazandusun community.
              </p>
              <div className="card-actions mt-4 flex flex-wrap gap-3">
                <button type="button" onClick={scrollToQuiz} className="btn btn-primary rounded-full">
                  Start Quiz <ChevronRight className="ml-1 inline h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="btn btn-outline rounded-full border-[#4A5F3F] text-[#4A5F3F] hover:border-[#4A5F3F] hover:bg-[#E8EFE3]"
                  onClick={() => setVideoOpen(true)}
                >
                  Watch Video
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-2xl ring-4 ring-[#F0F4EC]">
            <img
              src={sumazauHeroBg}
              alt="Sumazau dancers in traditional Kadazandusun attire"
              className="h-[400px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <SumazauVideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  )
}
