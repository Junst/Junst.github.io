import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

// Touch screens: the floating widgets (blob menu, music island, theme button) stay tucked behind the right edge so
// they never cover text. A small handle on the edge brings them out (tap, or swipe left); a tap anywhere else or a
// page change tucks them away again. Desktop is unaffected (the handle is hidden by CSS and the class does nothing).
const WIDGETS = '.blob-menu, #dynamic-island, .theme-fab, .edge-handle'

export function EdgeDock() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const startX = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dock-open', open)
  }, [open])

  useEffect(() => { setOpen(false) }, [loc.pathname])

  useEffect(() => {
    if (!open) return
    function onDown(e: PointerEvent) {
      const t = e.target as Element | null
      if (t && t.closest && t.closest(WIDGETS)) return
      setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  return (
    <button
      type="button"
      className="edge-handle"
      aria-label={open ? 'Hide menu' : 'Show menu'}
      aria-expanded={open}
      onClick={() => setOpen((o) => !o)}
      onTouchStart={(e) => { startX.current = e.touches[0].clientX }}
      onTouchMove={(e) => {
        if (startX.current !== null && startX.current - e.touches[0].clientX > 18) { setOpen(true); startX.current = null }
      }}
    >
      <span className="edge-handle-bar" aria-hidden="true" />
    </button>
  )
}
