import { useEffect, useRef, useState } from 'react'

const AUDIO_FILE =
  'Mystical Borneo Rainforest Healing Music 🌿 _ Sacred Dayak Sape for Relaxation [xfLvwYgrqUg].mp3'
const AUDIO_SRC = `/sound/${encodeURIComponent(AUDIO_FILE)}`
const DEFAULT_VOLUME = 0.22
const STORAGE_KEY = 'kaamatan-bgm-enabled'

export default function BackgroundMusic() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    return saved !== 'false'
  })
  const [needsTap, setNeedsTap] = useState(false)

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC)
    audio.loop = true
    audio.volume = DEFAULT_VOLUME
    audioRef.current = audio

    const tryPlay = async () => {
      if (!playing) return
      try {
        await audio.play()
        setNeedsTap(false)
      } catch {
        setNeedsTap(true)
      }
    }

    tryPlay()

    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    sessionStorage.setItem(STORAGE_KEY, playing ? 'true' : 'false')

    if (playing) {
      audio.play().then(() => setNeedsTap(false)).catch(() => setNeedsTap(true))
    } else {
      audio.pause()
      setNeedsTap(false)
    }
  }, [playing])

  const toggle = () => setPlaying((prev) => !prev)

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {needsTap && playing && (
        <div className="max-w-[220px] rounded-xl border border-neutral-200 bg-white/95 px-3 py-2 text-center text-xs font-medium text-[#374151] shadow-lg backdrop-blur-sm">
          Tap the music button to start the Borneo ambience
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        className={`btn btn-circle shadow-lg border bg-white/95 backdrop-blur-sm ${
          playing
            ? 'border-emerald-300 text-emerald-800 hover:bg-emerald-50'
            : 'border-neutral-300 text-neutral-500 hover:bg-neutral-100'
        }`}
        title={playing ? 'Turn off background music' : 'Turn on background music'}
        aria-label={playing ? 'Turn off background music' : 'Turn on background music'}
        aria-pressed={playing}
      >
        {playing ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 18V6l8 6-8 6zm-2 0H5V6h2v12z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.74 2.5-2.26 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
          </svg>
        )}
      </button>
    </div>
  )
}
