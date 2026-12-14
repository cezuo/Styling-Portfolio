import { useEffect, useRef } from 'react'

import { portfolioMedia } from '../../data/portfolio'
import { Button } from '../ui/button'

export function ServicesVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const media = video

    function playFromRandomPoint() {
      if (!Number.isFinite(media.duration) || media.duration <= 0) return

      const safeEnd = Math.max(0, media.duration - 0.35)
      media.currentTime = Math.random() * safeEnd
      void media.play().catch(() => undefined)
    }

    media.addEventListener('loadedmetadata', playFromRandomPoint)
    media.addEventListener('ended', playFromRandomPoint)

    if (media.readyState >= 1) playFromRandomPoint()

    return () => {
      media.removeEventListener('loadedmetadata', playFromRandomPoint)
      media.removeEventListener('ended', playFromRandomPoint)
    }
  }, [])

  return (
    <div className="services-video">
      <div className="services-video__frame">
        <video
          ref={videoRef}
          className="services-video__media"
          autoPlay
          muted
          playsInline
          preload="metadata"
          aria-label="Behind-the-scenes styling video"
        >
          <source src={portfolioMedia.servicesReel} type="video/mp4" />
        </video>
        <div className="services-video__wash" aria-hidden="true" />
        <Button asChild variant="outline" size="lg" className="services-video__button">
          <a href="#contact">Book me</a>
        </Button>
      </div>
    </div>
  )
}
