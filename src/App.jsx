import { Sparkles, Heart, Star, Gem } from 'lucide-react'
import './index.css'
import './App.css'

// WhatsApp number – altere para o número real da Giovanna Duarte Beauty
// Formato: código do país + DDD + número (sem espaços ou traços)
// Exemplo: 5511999999999 = +55 (Brasil) 11 99999-9999
const WHATSAPP_NUMBER = '5534996550086'
const WHATSAPP_MSG = encodeURIComponent(
  'Olá! Vim pelo Instagram e gostaria de agendar um horário com a Giovanna Duarte Beauty.')
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`

const features = [
  { icon: <Sparkles size={20} strokeWidth={1.5} />, label: 'Maquiagem profissional' },
  { icon: <Heart size={20} strokeWidth={1.5} />, label: 'Atendimento personalizado' },
  { icon: <Star size={20} strokeWidth={1.5} />, label: 'Produções para ocasiões especiais' },
  { icon: <Gem size={20} strokeWidth={1.5} />, label: 'Beleza com sofisticação' },
]

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

export default function App() {
  return (
    <main className="page" role="main">

      {/* ── HERO ── */}
      <section className="hero" aria-label="Apresentação da marca">
        {/* Foto de perfil sofisticada */}
        <div className="hero__photo-wrap" aria-hidden="true">
          {/* Pulsos decorativos externos */}
          <span className="hero__photo-pulse" />
          <span className="hero__photo-pulse hero__photo-pulse--delay" />
          {/* Anel gradiente giratório rose-gold */}
          <div className="hero__photo-ring" />
          {/* Foto */}
          <img
            src="/perfil1-opt.webp"
            alt="Giovanna Duarte Beauty"
            className="hero__photo"
          />
          {/* Brilho sutil no topo */}
          <div className="hero__photo-shine" />
        </div>

        <div className="hero__ornament" aria-hidden="true">
          <span className="hero__ornament-line" />
          <span className="hero__ornament-dot" />
          <span className="hero__ornament-line hero__ornament-line--right" />
        </div>

        <h1 className="hero__brand">
          Giovanna Duarte
          <span>Beauty</span>
        </h1>

        <p className="hero__tagline">
          Realçando sua beleza com sofisticação e delicadeza.
        </p>
      </section>

      {/* ── BIO ── */}
      <div className="bio" role="complementary" aria-label="Sobre Giovanna Duarte Beauty">
        <p>
          Maquiagem profissional com atendimento personalizado, focado em
          valorizar a beleza única de cada cliente. Uma experiência delicada
          do início ao fim.
        </p>
      </div>

      {/* ── CTA PRINCIPAL ── */}
      <div className="cta-wrap" id="cta-whatsapp">
        <div style={{ position: 'relative' }}>
          <div className="cta-pulse" aria-hidden="true" />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn"
            id="btn-agendar-whatsapp"
            aria-label="Agendar pelo WhatsApp com Giovanna Duarte Beauty"
          >
            <WhatsAppIcon />
            Agendar pelo WhatsApp
          </a>
        </div>
      </div>

      {/* ── DIVIDER ── */}
      <div className="divider" aria-hidden="true">
        <span className="divider__line" />
        <span className="divider__text">Serviços</span>
        <span className="divider__line" />
      </div>

      {/* ── FEATURES ── */}
      <div
        className="features"
        role="list"
        aria-label="Serviços oferecidos"
      >
        {features.map((f) => (
          <div className="feature-card" role="listitem" key={f.label}>
            <div className="feature-card__icon" aria-hidden="true">{f.icon}</div>
            <span className="feature-card__label">{f.label}</span>
          </div>
        ))}
      </div>

      {/* ── CLOSING ── */}
      <section className="closing" aria-label="Chamada para ação">
        <p className="closing__text">
          Agende seu horário e viva uma{' '}
          <strong>experiência de beleza única</strong>.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn cta-btn--outline"
          id="btn-reservar-horario"
          aria-label="Reservar meu horário pelo WhatsApp"
        >
          <WhatsAppIcon />
          Reservar meu horário
        </a>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <span className="footer__brand">Giovanna Duarte Beauty</span>
        <span className="footer__copy">© {new Date().getFullYear()} · Todos os direitos reservados</span>
      </footer>

    </main>
  )
}
