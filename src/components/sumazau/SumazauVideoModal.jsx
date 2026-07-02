import { useEffect, useRef } from 'react'

const SUMAZAU_VIDEO_ID = 'svFbZEhVVDg'

export default function SumazauVideoModal({ isOpen, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  const handleClose = () => {
    onClose?.()
  }

  return (
    <dialog ref={dialogRef} className="modal" onClose={handleClose}>
      <div className="modal-box max-w-4xl border border-neutral-200 bg-[#FFFBF5]">
        <h3 className="text-lg font-bold text-[#3B4A2F]">Sumazau Dance Performance</h3>
        <p className="mt-1 text-sm text-gray-600">
          Traditional Sumazau and Magagung from Penampang, Sabah.
        </p>

        <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl bg-black shadow-md">
          {isOpen && (
            <iframe
              title="Sumazau traditional dance performance"
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${SUMAZAU_VIDEO_ID}?autoplay=1&rel=0`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>

        <div className="modal-action">
          <button type="button" className="btn btn-primary rounded-full" onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="submit" aria-label="Close video">close</button>
      </form>
    </dialog>
  )
}
