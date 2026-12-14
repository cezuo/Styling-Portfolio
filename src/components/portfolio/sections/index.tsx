import { useState, type FormEvent } from 'react'
import { Mail, Play, Plus } from 'lucide-react'

import { catalogItems, portfolioMedia, services, videoSpots } from '../../../data/portfolio'
import { cn } from '../../../lib/utils'
import { Button } from '../../ui/button'
import { MotionSignature } from '../MotionSignature'
import { ServicesVideo } from '../ServicesVideo'
import { InstagramIcon, PlaceholderImage, Reveal, SectionIntro } from '../PortfolioPrimitives'

export function AboutSection() {
  return (
    <section id="about" className="split-story section-block">
      <Reveal className="split-story__image">
        <PlaceholderImage
          className="about-portrait-frame"
          tone="placeholder-portrait"
          label="Sebastian Wagnac portrait"
          src={portfolioMedia.headshot}
          alt="Portrait of Sebastian Wagnac wearing a pink graphic tee, wide jeans, and sneakers"
        />
      </Reveal>
      <Reveal className="split-story__copy" delay={0.1}>
        <SectionIntro
          kicker="About me"
          title="Always remember the feeling."
          copy="I’m Sebastian Wagnac, an independent stylist and visual director building a practice around personal expression, thoughtful proportion, and the details that make a look feel unmistakably yours."
        />
        <p className="split-story__body">I work with people, artists, and creative teams to shape wardrobes and visual worlds — from closet edits and personal styling to editorial, campaign, and on-set commissions. My approach is collaborative, considered, and grounded in helping you feel more like yourself.</p>
        <p className="split-story__signature"><strong>Sebastian Wagnac</strong> — Independent stylist + visual director</p>
        <Button asChild variant="solid" size="md"><a href="#contact">Work with me</a></Button>
      </Reveal>
    </section>
  )
}

export function ServicesSection() {
  return (
    <section id="services" className="services-section section-block">
      <Reveal>
        <SectionIntro
          kicker="Services"
          title="A wardrobe with somewhere to go."
          copy="Bring a brief, a closet, a campaign, or simply a feeling you want to make visible."
        />
      </Reveal>
      <div className="services-grid">
        {services.map((service, index) => (
          <Reveal key={service.number} delay={index * 0.08} className="service-card">
            <PlaceholderImage
              className="service-photo-frame"
              tone={service.tone}
              label={`Service ${service.number}`}
              src={service.image}
              alt={service.alt}
            />
            <div className="service-card__info">
              <div>
                <p className="eyebrow">{service.number} / {service.title}</p>
                <p>{service.description}</p>
              </div>
              <span className="service-card__plus"><Plus className="size-4" strokeWidth={1.5} /></span>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <ServicesVideo />
      </Reveal>
    </section>
  )
}

export function MotionStudiesSection() {
  return (
    <section id="motion" className="motion-section section-block">
      <Reveal>
        <SectionIntro
          kicker="Motion studies"
          title="Let the work move."
          copy="Use these spaces for reels, fitting-room clips, behind-the-scenes moments, and the small gestures that stills cannot hold."
        />
      </Reveal>
      <div className="video-grid">
        {videoSpots.map((spot, index) => (
          <Reveal key={spot.label} delay={index * 0.08} className={cn('video-card', index === 0 && 'video-card--featured')}>
            <div className={cn('video-placeholder', spot.tone)}>
              <video className="video-placeholder__media" autoPlay muted loop playsInline preload="metadata" aria-label={`${spot.label}: ${spot.title}`}>
                <source src={spot.video} type="video/mp4" />
              </video>
              <div className="video-placeholder__wash" />
              <span className="video-placeholder__play" aria-hidden="true"><Play className="size-5" fill="currentColor" strokeWidth={1.25} /></span>
              <div className="video-placeholder__details">
                <span>{spot.label}</span>
                <strong>{spot.title}</strong>
              </div>
            </div>
          </Reveal>
        ))}
        <Reveal className="motion-signature-card" delay={0.18}>
          <MotionSignature />
        </Reveal>
      </div>
    </section>
  )
}

export function CatalogSection() {
  return (
    <section id="catalog" className="catalog-section section-block">
      <Reveal>
        <SectionIntro
          kicker="The catalog"
          title="Looks, references, and visual worlds in progress."
          copy="These are placeholders for your portfolio: finished looks, campaign frames, fittings, moodboards, and the details that make your eye recognizable."
        />
      </Reveal>
      <div className="catalog-grid">
        {catalogItems.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.06} className={cn('catalog-card', index === 0 && 'catalog-card--wide', item.orientation && `catalog-card--${item.orientation}`)}>
            <PlaceholderImage tone={item.tone} label={item.label} src={item.image} alt={item.alt} />
            <div className="catalog-card__overlay">
              <p>{item.category}</p>
              <h3>{item.title}</h3>
              {!item.image && <span>Replace image</span>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="contact-section section-block">
      <Reveal className="contact-section__heading">
        <SectionIntro kicker="Book now" title="Start with the story." copy="Tell me what you are working on, what you want to feel, or what you have not been able to name yet." />
        <div className="contact-section__links">
          <a href="mailto:sebastianwagnac@gmail.com"><Mail className="size-4" /> sebastianwagnac@gmail.com</a>
          <a href="https://www.instagram.com/sebastianwagnac/" target="_blank" rel="noreferrer"><InstagramIcon className="size-4" /> @sebastianwagnac</a>
        </div>
      </Reveal>
      <Reveal className="contact-form-wrap" delay={0.1}>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label><span>Name</span><input name="name" required placeholder="Your name" /></label>
          <label><span>Email</span><input type="email" name="email" required placeholder="you@example.com" /></label>
          <label><span>Project</span><textarea name="message" required placeholder="A little about the person, project, or world…" /></label>
          <Button type="submit" variant="coral" size="lg">{submitted ? 'Brief received' : 'Send the brief'}</Button>
        </form>
      </Reveal>
    </section>
  )
}
