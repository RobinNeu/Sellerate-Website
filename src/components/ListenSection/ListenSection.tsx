import { useEffect, useMemo, useRef, useState } from 'react'
import './ListenSection.css'

interface ListenSectionProps {
  /** Public path, z.B. "/demo.mp3" */
  audioSrc?: string
}

export const ListenSection = ({ audioSrc = '/demo.mp3' }: ListenSectionProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const phoneImgRef = useRef<HTMLImageElement | null>(null)
  const phoneAlphaRef = useRef<{ data: Uint8ClampedArray; width: number; height: number } | null>(null)
  const lastPointerTypeRef = useRef<string | null>(null)
  const allowClickRef = useRef(true)
  const lastHitRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isHit, setIsHit] = useState(false)

  const label = useMemo(() => {
    if (hasError) return 'MP3 fehlt noch'
    return isPlaying ? 'Pause' : 'Abspielen'
  }, [hasError, isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onEnded = () => setIsPlaying(false)
    const onError = () => setHasError(true)

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', onError)
    }
  }, [])

  useEffect(() => {
    const img = new Image()
    img.src = '/phone.png'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      phoneAlphaRef.current = { data: imageData.data, width: canvas.width, height: canvas.height }
    }
  }, [])

  const hitTestPhone = (clientX: number, clientY: number) => {
    const imgEl = phoneImgRef.current
    const alpha = phoneAlphaRef.current
    if (!imgEl || !alpha) return true // fallback: nicht blockieren, wenn wir nicht testen können

    const rect = imgEl.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return false

    const nx = Math.floor((x / rect.width) * alpha.width)
    const ny = Math.floor((y / rect.height) * alpha.height)
    const clampedX = Math.min(alpha.width - 1, Math.max(0, nx))
    const clampedY = Math.min(alpha.height - 1, Math.max(0, ny))
    const idx = (clampedY * alpha.width + clampedX) * 4 + 3
    const a = alpha.data[idx] ?? 0
    return a > 10
  }

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio || hasError) return

    try {
      if (audio.paused) {
        await audio.play()
      } else {
        audio.pause()
      }
    } catch {
      setHasError(true)
    }
  }

  return (
    <section id="listen" className="listen-section">
      <div className="listen-layout">
        <button
          type="button"
          className={`listen-phone ${isHit ? 'is-hit' : ''} ${isPlaying ? 'is-playing' : ''} ${hasError ? 'has-error' : ''}`}
          onPointerMove={(e) => {
            lastPointerTypeRef.current = e.pointerType
            if (hasError) return
            if (e.pointerType !== 'mouse') return
            const hit = hitTestPhone(e.clientX, e.clientY)
            if (hit !== lastHitRef.current) {
              lastHitRef.current = hit
              setIsHit(hit)
            }
          }}
          onPointerLeave={() => {
            lastHitRef.current = false
            setIsHit(false)
          }}
          onPointerDown={(e) => {
            lastPointerTypeRef.current = e.pointerType
            if (hasError) return
            // Nur bei Maus wirklich auf Alpha-Hit-Test beschränken (Touch soll nicht frustrieren).
            if (e.pointerType === 'mouse') {
              const hit = hitTestPhone(e.clientX, e.clientY)
              allowClickRef.current = hit
              if (!hit) {
                lastHitRef.current = false
                setIsHit(false)
              }
            } else {
              allowClickRef.current = true
            }
          }}
          onClick={() => {
            // Keyboard: lastPointerType ist null → immer erlauben
            if (lastPointerTypeRef.current === 'mouse' && !allowClickRef.current) return
            togglePlayback()
          }}
          aria-label={label}
        >
          <img ref={phoneImgRef} className="listen-phone-image" src="/phone.png" alt="Telefon" />
          <span className="listen-overlay" aria-hidden="true" />
          <span className="listen-chip" aria-hidden="true">
            {label}
          </span>
        </button>

        <div className="listen-copy">
          <h2 className="listen-title">So hört sich ein Akquise-Anruf bei uns an</h2>
          <p className="listen-text">
            5 spezialisierte Seller, damit wir auf Augenhöhe mit Entscheidern sprechen können.
          </p>
          {hasError && (
            <p className="listen-hint">
              Upload die MP3 bitte nach <code>/public</code> (z.B. <code>demo.mp3</code>) – dann spielt sie hier automatisch ab.
            </p>
          )}
        </div>
      </div>

      <audio ref={audioRef} preload="none" src={audioSrc} />
    </section>
  )
}


