import { useNavigate } from 'react-router-dom'

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="border-t border-neutral-200 bg-[#3B4A2F] text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-lg font-semibold tracking-wide">Kaamatan Cultural Festival</p>
          <p className="mt-1 text-sm text-white/75">Celebrating Kadazan-Dusun heritage in Sabah, Malaysia</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <button type="button" className="hover:text-emerald-200 transition" onClick={() => navigate('/explore')}>
            Explore
          </button>
          <button type="button" className="hover:text-emerald-200 transition" onClick={() => navigate('/sulam')}>
            Meet the Creators
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        Preserve Culture · Share Heritage
      </div>
    </footer>
  )
}
