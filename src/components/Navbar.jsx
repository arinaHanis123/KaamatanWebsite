import { useNavigate, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { label: 'Attire', path: '/traditional', full: 'Traditional Attire' },
  { label: 'Dance', path: '/sumazau', full: 'Traditional Dance' },
  { label: 'Food', path: '/hinava', full: 'Food' },
  { label: 'Sports', path: '/huminodun', full: 'Sports' },
]

const SECONDARY_LINKS = [
  { label: 'Explore', path: '/explore' },
  { label: 'Creators', path: '/sulam' },
]

export default function Navbar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const isActive = (path) => pathname === path

  const goTo = (path) => {
    navigate(path)
    document.getElementById('nav-drawer')?.click()
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#3B4A2F]/10 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="drawer">
        <input id="nav-drawer" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            {/* Logo */}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex shrink-0 items-center gap-3 text-left transition hover:opacity-90"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B4A2F] text-sm font-bold text-white shadow-sm">
                K
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold leading-tight text-[#3B4A2F]">Kaamatan</p>
                <p className="text-[10px] font-medium uppercase tracking-widest text-emerald-700">
                  Cultural Festival
                </p>
              </div>
            </button>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 p-1 lg:flex" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  title={item.full}
                  onClick={() => navigate(item.path)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive(item.path)
                      ? 'bg-[#3B4A2F] text-white shadow-sm'
                      : 'text-neutral-600 hover:bg-white hover:text-[#3B4A2F]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/explore')}
                className={`btn btn-sm hidden rounded-full border-0 sm:inline-flex ${
                  isActive('/explore')
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                Explore
              </button>

              <label
                htmlFor="nav-drawer"
                className="btn btn-ghost btn-square btn-sm lg:hidden"
                aria-label="Open menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        <div className="drawer-side z-50">
          <label htmlFor="nav-drawer" aria-label="Close menu" className="drawer-overlay" />
          <div className="flex min-h-full w-72 flex-col bg-white p-0">
            <div className="border-b border-neutral-100 bg-[#3B4A2F] px-6 py-6 text-white">
              <p className="text-lg font-bold">Kaamatan</p>
              <p className="mt-1 text-xs text-white/70">Cultural Festival · Sabah</p>
            </div>

            <ul className="menu flex-1 gap-1 p-4">
              <li>
                <button type="button" className={isActive('/') ? 'active font-semibold' : ''} onClick={() => goTo('/')}>
                  Home
                </button>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    className={isActive(item.path) ? 'active font-semibold' : ''}
                    onClick={() => goTo(item.path)}
                  >
                    {item.full}
                  </button>
                </li>
              ))}
              <li className="menu-title mt-4 text-xs uppercase tracking-wider">More</li>
              {SECONDARY_LINKS.map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    className={isActive(link.path) ? 'active font-semibold' : ''}
                    onClick={() => goTo(link.path)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}
