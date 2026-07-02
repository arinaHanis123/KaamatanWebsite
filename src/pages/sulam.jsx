import { useState } from 'react'
import rynee from '../assets/rynee.jpg'
import athirah from '../assets/athirah1.jpg'
import dhia from '../assets/dhia.jpg'
import arina from '../assets/arina.jpg'
import { useNavigate } from 'react-router-dom'
import PageLayout from '../components/PageLayout'
import '../App.css'

const students = [
  { name: 'Arina', image: arina, role: 'Traditional Attire', desc: 'Developed the virtual fitting room experience showcasing Kadazan-Dusun costumes.', link: '/traditional' },
  { name: 'Dhia', image: dhia, role: 'Traditional Dance', desc: 'Created the Sumazau dance section celebrating movement and festival performance.', link: '/sumazau' },
  { name: 'Rynee', image: rynee, role: 'Food', desc: 'Built the Hinava page with cultural context and an interactive food quiz.', link: '/hinava' },
  { name: 'Athirah', image: athirah, role: 'Sports', desc: 'Designed the Mipulos interactive game and sports storytelling experience.', link: '/huminodun' },
]

export default function Sulam() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  return (
    <PageLayout>
      <section className="site-section">
        <div className="site-container flex flex-col items-center text-center">
          <div className="badge badge-outline border-emerald-600 text-emerald-800">SULAM Project Team</div>
          <h1 className="site-heading mt-3 text-center">Meet the Creators</h1>
          <p className="site-subtext mx-auto mt-4 max-w-2xl text-center">
            This website was created as a cultural learning project about the Kaamatan Festival.
            Each team member contributed a section exploring a different part of Kadazan-Dusun heritage.
          </p>
        </div>

        <div className="site-container mt-14">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {students.map((student) => (
              <div
                key={student.name}
                className="card cursor-pointer bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                onClick={() => setSelected(student)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelected(student)}
              >
                <div className="card-body items-center text-center">
                  <div className="avatar">
                    <div className="w-24 rounded-full ring ring-emerald-300 ring-offset-2">
                      <img src={student.image} alt={student.name} />
                    </div>
                  </div>
                  <h2 className="card-title mt-4 text-2xl text-[#3B4A2F]">{student.name}</h2>
                  <span className="badge badge-primary badge-outline">{student.role}</span>
                  <p className="mt-3 text-sm text-gray-600">{student.desc}</p>
                  <div className="card-actions mt-4">
                    <button type="button" className="btn btn-ghost btn-sm text-emerald-700">View profile →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-md">
            <button type="button" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => setSelected(null)}>✕</button>
            <div className="flex flex-col items-center text-center">
              <div className="avatar mb-4">
                <div className="w-20 rounded-full ring ring-emerald-400 ring-offset-2">
                  <img src={selected.image} alt={selected.name} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#3B4A2F]">{selected.name}</h3>
              <span className="badge badge-primary mt-2">{selected.role}</span>
              <p className="mt-4 text-gray-600">{selected.desc}</p>
              <button type="button" className="btn btn-primary rounded-full mt-6" onClick={() => { navigate(selected.link); setSelected(null) }}>
                Visit their section
              </button>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button type="button" onClick={() => setSelected(null)}>close</button>
          </form>
        </dialog>
      )}
    </PageLayout>
  )
}
