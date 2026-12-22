'use client'

import { useRef, useState } from 'react'
import { Expand, X, ZoomIn, ZoomOut } from 'lucide-react'

export default function GuideImage({ src, alt, className, children }) {
  const ref = useRef(null)
  const [zoom, setZoom] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = () => setZoom(value => !value)
  return <>
    <a className={className} href={src} target="_blank" rel="noopener noreferrer"
      aria-label={'Enlarge screenshot. ' + alt}
      onClick={event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !ref.current?.showModal) return
        event.preventDefault()
        setOpen(true)
        ref.current.showModal()
      }}>{children}<span className="help-expand"><Expand size={16} aria-hidden="true" /></span></a>
    <dialog ref={ref} className="help-zoom" aria-label="Screenshot viewer"
      onClick={event => { if (event.target === event.currentTarget) ref.current.close() }}
      onClose={() => { setOpen(false); setZoom(false) }}>
      {open && <>
        <div className="help-zoom-bar">
          <span>{alt}</span>
          <button type="button" onClick={toggle} aria-label={zoom ? 'Fit to window' : 'Zoom in'}>{zoom ? <ZoomOut/> : <ZoomIn/>}</button>
          <button type="button" aria-label="Close screenshot" onClick={() => ref.current.close()}><X/></button>
        </div>
        <div className="help-zoom-scroll" data-zoom={zoom}>
          <img src={src} alt={alt} onClick={toggle} />
        </div>
      </>}
    </dialog>
  </>
}
