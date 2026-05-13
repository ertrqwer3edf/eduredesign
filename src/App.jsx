import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  FileText,
  GraduationCap,
  Landmark,
  Mail,
  Menu,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const services = [
  {
    icon: BriefcaseBusiness,
    title: 'Estudio jurídico educacional',
    text: 'Defensa, demandas, recursos y acompañamiento especializado para conflictos del entorno escolar.',
  },
  {
    icon: Scale,
    title: 'Asesoría laboral docente',
    text: 'Despidos, acoso, sumarios, sindicatos, cargas horarias y vulneración de derechos.',
  },
  {
    icon: GraduationCap,
    title: 'Comunidad educativa',
    text: 'Orientación para docentes, apoderados, estudiantes, asistentes y equipos directivos.',
  },
  {
    icon: FileText,
    title: 'Convivencia y protocolos',
    text: 'Reglamentos internos, protocolos, investigación y acompañamiento a equipos de convivencia.',
  },
]

const pillars = [
  'Normativa educacional',
  'Derecho laboral',
  'Estrategia institucional',
  'Acompañamiento humano',
]

const navLinks = [
  ['Acerca', '#acerca'],
  ['Servicios', '#servicios'],
  ['Noticias', '#noticias'],
  ['Contacto', '#contacto'],
]

const metrics = [
  ['Jurídico', 'Foco experto'],
  ['Educación', 'Contexto real'],
  ['360°', 'Acompañamiento'],
]

const cases = [
  'Despidos injustificados y vulneración de derechos',
  'Acoso laboral, convivencia escolar y denuncias',
  'Reconocimiento oficial, sostenedores y gestión normativa',
]

function Logo() {
  return (
    <a href="#inicio" className="group flex items-center gap-3" aria-label="EDULEX inicio">
      <span className="relative grid size-11 place-items-center overflow-hidden rounded-[14px] border border-gold/30 bg-ink shadow-mark">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_32%_18%,rgba(223,174,79,.72),transparent_32%),linear-gradient(135deg,rgba(255,255,255,.08),transparent)]" />
        <Scale className="relative size-5 text-gold" strokeWidth={1.8} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.16em] text-ink">EDULEX</span>
        <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gold-dark">
          Fundación legal educativa
        </span>
      </span>
    </a>
  )
}

function AmbientField() {
  const mountRef = useRef(null)

  useEffect(() => {
    if (!mountRef.current) return undefined

    let cleanup = () => {}
    let cancelled = false
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    import('three').then((THREE) => {
      if (cancelled || !mountRef.current) return

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
      camera.position.set(0, 0, 7)

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6))
      mountRef.current.appendChild(renderer.domElement)

      const group = new THREE.Group()
      scene.add(group)

      const geometry = new THREE.IcosahedronGeometry(2.1, 3)
      const material = new THREE.MeshBasicMaterial({
        color: 0xc09239,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      })
      const mesh = new THREE.Mesh(geometry, material)
      group.add(mesh)

      const particleGeometry = new THREE.BufferGeometry()
      const count = 120
      const positions = new Float32Array(count * 3)
      for (let i = 0; i < count; i += 1) {
        const radius = 1.8 + Math.random() * 3.8
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(Math.random() * 2 - 1)
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i * 3 + 2] = radius * Math.cos(phi)
      }
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

      const particleMaterial = new THREE.PointsMaterial({
        color: 0xdfae4f,
        size: 0.035,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
      })
      const particles = new THREE.Points(particleGeometry, particleMaterial)
      group.add(particles)

      const resize = () => {
        if (!mountRef.current) return
        const { clientWidth, clientHeight } = mountRef.current
        renderer.setSize(clientWidth, clientHeight)
        camera.aspect = clientWidth / clientHeight
        camera.updateProjectionMatrix()
      }

      let frameId
      const tick = () => {
        if (!prefersReducedMotion) {
          group.rotation.y += 0.0016
          group.rotation.x = Math.sin(Date.now() * 0.00018) * 0.12
          particles.rotation.z -= 0.0009
        }
        renderer.render(scene, camera)
        frameId = window.requestAnimationFrame(tick)
      }

      resize()
      tick()
      window.addEventListener('resize', resize)

      cleanup = () => {
        window.cancelAnimationFrame(frameId)
        window.removeEventListener('resize', resize)
        geometry.dispose()
        material.dispose()
        particleGeometry.dispose()
        particleMaterial.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    })

    return () => {
      cancelled = true
      cleanup()
    }
  }, [])

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 opacity-95" aria-hidden="true" />
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="min-h-screen overflow-hidden bg-porcelain font-body text-ink">
      <section id="inicio" className="relative min-h-[92svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_18%,rgba(223,174,79,.26),transparent_28%),radial-gradient(circle_at_18%_30%,rgba(1,26,36,.18),transparent_30%),linear-gradient(180deg,#f7f5ef_0%,#fffdf8_58%,#eef4f2_100%)]" />
        <div className="absolute inset-0 bg-grid opacity-[0.34]" />
        <AmbientField />

        <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 rounded-full border border-white/70 bg-white/45 px-7 py-3 text-sm font-semibold text-ink/70 shadow-glass backdrop-blur-xl lg:flex">
            {navLinks.map(([label, href]) => (
              <a key={label} className="transition hover:text-gold-dark" href={href}>{label}</a>
            ))}
          </nav>
          <a className="hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-ink transition hover:-translate-y-0.5 hover:bg-ink-soft md:inline-flex" href="tel:+56954024125">
            <Phone className="size-4" /> +56 9 5402 4125
          </a>
          <button
            className="grid size-11 place-items-center rounded-full border border-ink/10 bg-white/70 shadow-glass backdrop-blur lg:hidden"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
            type="button"
          >
            <Menu className="size-5" />
          </button>
          {menuOpen && (
            <div className="absolute left-5 right-5 top-20 z-30 rounded-[1.5rem] border border-white/70 bg-white/88 p-3 shadow-panel backdrop-blur-xl lg:hidden">
              <div className="grid gap-1">
                {navLinks.map(([label, href]) => (
                  <a
                    key={label}
                    className="rounded-2xl px-4 py-3 font-semibold text-ink/72 transition hover:bg-porcelain hover:text-gold-dark"
                    href={href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </header>

        <div className="relative z-10 mx-auto grid min-h-[calc(92svh-88px)] w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[1.08fr_.92fr]">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-white/55 px-4 py-2 text-sm font-semibold text-ink/75 shadow-glass backdrop-blur-xl">
              <Sparkles className="size-4 text-gold-dark" />
              Asesoría legal educativa con visión institucional
            </div>
            <h1 className="max-w-5xl font-display text-5xl font-semibold leading-[0.96] tracking-[-0.02em] text-ink sm:text-6xl lg:text-8xl">
              Derecho educativo para decisiones importantes.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-ink/68 sm:text-xl">
              EDULEX acompaña a personas e instituciones del mundo educativo con estrategia jurídica,
              criterio profesional y compromiso humano.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 font-semibold text-white shadow-ink transition hover:-translate-y-1 hover:bg-ink-soft" href="mailto:contacto@edulex.cl">
                Haz tu consulta
                <ArrowRight className="size-5 transition group-hover:translate-x-1" />
              </a>
              <a className="inline-flex items-center justify-center gap-3 rounded-full border border-ink/10 bg-white/62 px-7 py-4 font-semibold text-ink shadow-glass backdrop-blur-xl transition hover:-translate-y-1 hover:border-gold/40" href="#servicios">
                Ver servicios
              </a>
            </div>
          </div>

          <aside className="relative mx-auto w-full max-w-[520px] lg:mr-0">
            <div className="absolute -inset-5 rounded-[2.2rem] bg-gradient-to-br from-gold/20 via-white/20 to-ink/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/50 p-5 shadow-panel backdrop-blur-2xl">
              <div className="rounded-[1.45rem] bg-ink p-6 text-white">
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-gold">EDULEX</p>
                    <h2 className="mt-3 font-display text-3xl font-semibold">Mapa de confianza</h2>
                  </div>
                  <ShieldCheck className="size-10 text-gold" strokeWidth={1.5} />
                </div>
                <div className="mt-6 grid gap-3">
                  {pillars.map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3">
                      <Check className="size-4 text-gold" />
                      <span className="text-sm font-medium text-white/82">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {metrics.map(([value, label]) => (
                  <div key={value} className="rounded-2xl border border-ink/5 bg-white/70 p-4 text-center">
                    <p className="font-display text-2xl font-semibold text-ink">{value}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink/48">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="acerca" className="relative bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.82fr_1.18fr]">
          <div>
            <p className="section-kicker">Acerca de nosotros</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
              Especialistas en el cruce entre educación, ley y personas.
            </h2>
          </div>
          <div className="grid gap-6 text-lg leading-8 text-ink/68">
            <p>
              La nueva EDULEX se presenta como una firma/fundación moderna: precisa en lo jurídico,
              cercana en el trato y sofisticada en la lectura del sistema educativo.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {['Confiables', 'Experimentados', 'Profesionales', 'Especializados'].map((item) => (
                <div key={item} className="rounded-3xl border border-ink/8 bg-porcelain p-6 transition hover:-translate-y-1 hover:border-gold/35 hover:shadow-soft">
                  <BookOpenCheck className="mb-5 size-6 text-gold-dark" />
                  <h3 className="font-display text-2xl font-semibold text-ink">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="bg-ink px-5 py-24 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="section-kicker text-gold">Servicios</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
                Soluciones legales para cada tensión del ecosistema educativo.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-white/58">
              Un sistema claro de asesoría, defensa y prevención, diseñado para resolver sin perder de vista el impacto humano.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {services.map(({ icon: Icon, title, text }) => (
              <article key={title} className="group min-h-[300px] rounded-[1.6rem] border border-white/10 bg-white/[0.055] p-7 transition hover:-translate-y-2 hover:border-gold/40 hover:bg-white/[0.085]">
                <div className="mb-8 grid size-13 place-items-center rounded-2xl bg-gold text-ink">
                  <Icon className="size-6" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-white/62">{text}</p>
                <ArrowRight className="mt-8 size-5 text-gold opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="metodo" className="relative px-5 py-24 sm:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f7f5ef,#eef4f2)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[2rem] border border-white/80 bg-white/52 p-8 shadow-panel backdrop-blur-xl sm:p-10">
            <p className="section-kicker">Método</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
              Diagnóstico, estrategia y ejecución con trazabilidad.
            </h2>
            <div className="mt-10 space-y-5">
              {['Escucha y contexto', 'Evaluación jurídica', 'Plan de acción', 'Acompañamiento continuo'].map((step, index) => (
                <div key={step} className="flex gap-5 rounded-3xl border border-ink/7 bg-white/70 p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-gold">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{step}</h3>
                    <p className="mt-1 leading-7 text-ink/60">Claridad para decidir y respaldo profesional en cada etapa.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid content-between gap-5">
            {cases.map((item) => (
              <div key={item} className="rounded-[2rem] border border-ink/7 bg-white p-8 shadow-soft">
                <Landmark className="mb-7 size-7 text-gold-dark" />
                <h3 className="font-display text-3xl font-semibold tracking-[-0.01em]">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="noticias" className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <p className="section-kicker">Noticias</p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
                Criterio actualizado para un entorno educativo cambiante.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-ink/62">
              Una vitrina editorial sobria para explicar fallos, cambios normativos y claves prácticas
              sin perder precisión jurídica.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              ['Normativa', 'Claves para revisar reglamentos internos con mirada preventiva.'],
              ['Laboral', 'Cómo enfrentar un despido injustificado en el contexto educativo.'],
              ['Convivencia', 'Protocolos claros para comunidades escolares más seguras.'],
            ].map(([tag, title]) => (
              <article key={title} className="group rounded-[1.6rem] border border-ink/8 bg-porcelain p-7 transition hover:-translate-y-2 hover:border-gold/35 hover:bg-white hover:shadow-soft">
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold-dark">{tag}</p>
                <h3 className="mt-7 font-display text-2xl font-semibold leading-tight">{title}</h3>
                <div className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-ink/58 transition group-hover:text-gold-dark">
                  Leer análisis <ArrowRight className="size-4" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] bg-ink text-white shadow-ink">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_.9fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <p className="section-kicker text-gold">Contacto</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold tracking-[-0.02em] sm:text-6xl">
                Consigue la justicia que mereces.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/62">
                Empoderándote para buscar resultados justos y equitativos con una asesoría seria,
                moderna y especializada.
              </p>
            </div>
            <div className="border-t border-white/10 bg-white/[0.055] p-8 sm:p-12 lg:border-l lg:border-t-0">
              <div className="space-y-4">
                <a className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-5 transition hover:border-gold/45 hover:bg-white/[0.1]" href="mailto:contacto@edulex.cl">
                  <Mail className="size-5 text-gold" />
                  contacto@edulex.cl
                </a>
                <a className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-5 transition hover:border-gold/45 hover:bg-white/[0.1]" href="tel:+56954024125">
                  <Phone className="size-5 text-gold" />
                  +56 9 5402 4125
                </a>
              </div>
              <a className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 font-semibold text-ink transition hover:-translate-y-1 hover:bg-gold-light" href="mailto:contacto@edulex.cl">
                Contactanos
                <ArrowRight className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/8 bg-porcelain px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_repeat(4,1fr)]">
            <div>
              <Logo />
              <p className="mt-6 max-w-sm leading-7 text-ink/60">
                Con experiencia, formación, conocimientos, habilidades y compromiso humano.
              </p>
            </div>
            <FooterColumn title="Menu" items={[
              ['Acerca de nosotros', '#acerca'],
              ['Servicios', '#servicios'],
              ['Noticias', '#noticias'],
              ['Contacto', '#contacto'],
            ]} />
            <div>
              <h3 className="footer-title">Síguenos</h3>
              <div className="mt-4 flex gap-3">
                <a className="social-link" href="https://www.facebook.com/" aria-label="Facebook">Fb</a>
                <a className="social-link" href="https://www.instagram.com/fundacion_edulex/" aria-label="Instagram">Ig</a>
              </div>
            </div>
            <div>
              <h3 className="footer-title">Contáctanos</h3>
              <p className="mt-4 text-sm font-semibold text-ink/45">Email:</p>
              <a className="footer-link" href="mailto:contacto@edulex.cl">contacto@edulex.cl</a>
              <p className="mt-4 text-sm font-semibold text-ink/45">Teléfono:</p>
              <a className="footer-link" href="tel:+56954024125">+56 9 5402 4125</a>
            </div>
            <div>
              <h3 className="footer-title">Marca</h3>
              <p className="mt-4 font-display text-xl font-semibold tracking-[0.08em]">FUNDACION EDULEX</p>
              <p className="mt-3 leading-7 text-ink/58">Estudio juridico/Consultora/Fundacion</p>
            </div>
          </div>
          <div className="mt-14 border-t border-ink/8 pt-7 text-sm text-ink/48">
            © 2025. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </main>
  )
}

function FooterColumn({ title, items }) {
  return (
    <div>
      <h3 className="footer-title">{title}</h3>
      <div className="mt-4 grid gap-3">
        {items.map(([item, href]) => (
          <a key={item} className="footer-link" href={href}>
            {item}
          </a>
        ))}
      </div>
    </div>
  )
}

export default App
