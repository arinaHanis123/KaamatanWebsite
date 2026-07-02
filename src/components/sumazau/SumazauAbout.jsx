import sumazauImg from '../../assets/sumazau2.jpg'
import '../../App.css'

export default function SumazauAbout() {
  return (
    <section id="sumazau-about" className="site-section bg-white">
      <div className="site-container">
        <div className="mb-10 text-center">
          <p className="site-eyebrow">Cultural Heritage</p>
          <h2 className="site-heading mt-3">About Sumazau</h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex justify-center">
            <img
              src={sumazauImg}
              alt="Sumazau dance performance"
              className="h-[400px] w-full max-w-lg rounded-2xl object-cover shadow-xl ring-4 ring-[#F0F4EC]"
            />
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-outline border-[#4A5F3F] text-[#4A5F3F]">Sabah</span>
              <span className="badge badge-outline border-[#4A5F3F] text-[#4A5F3F]">Kadazandusun</span>
              <span className="badge badge-outline border-[#4A5F3F] text-[#4A5F3F]">Traditional Dance</span>
            </div>

            <div className="info-content-box">
              <h3 className="text-xl">What is Sumazau?</h3>
              <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#374151]">
                <strong className="text-[#1F2937]">Sumazau</strong> is the iconic traditional dance of Sabah
                and is closely associated with the Kadazandusun community. The dance is distinguished by its
                graceful movements, where dancers gently extend and sway their arms to imitate the flight of
                birds, symbolising harmony between humans and nature.
              </p>
            </div>

            <div className="info-content-box">
              <h3 className="text-xl">When is it performed?</h3>
              <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#374151]">
                Traditionally, Sumazau is performed by male and female dancers in pairs, accompanied by the
                rhythmic sounds of gongs and drums. Today, it is widely showcased during the Kaamatan Festival,
                cultural performances, welcoming ceremonies, and official celebrations as one of Sabah&apos;s most
                recognised cultural traditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
