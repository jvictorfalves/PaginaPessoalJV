import { useEffect } from 'react'

function App() {
  const profile = {
    name: 'João Victor Fernandes Alves',
    role: 'Profissional em desenvolvimento na área comercial e mercado financeiro',
    summary:
      'Sou uma pessoa comunicativa, proativa e com facilidade de adaptação a novas situações. Atualmente, atuo há 1 ano como estagiário no Sicoob Unicentro Norte Brasileiro, desenvolvendo experiência com atendimento, rotinas administrativas e suporte às atividades da agência. Tenho bom relacionamento interpessoal, organização e comprometimento, além de estar em constante busca por aprendizado e evolução profissional.',
    experience: {
      title: 'Estagiário',
      company: 'Sicoob Unicentro Norte Brasileiro',
      period: '2025 – Atual',
      activities: [
        'Apoio nas rotinas administrativas da agência',
        'Atendimento ao público e suporte às demandas internas',
        'Auxílio na organização de processos e atividades do setor',
        'Desenvolvimento de habilidades em comunicação, responsabilidade e trabalho em equipe'
      ]
    },
    education: [
      {
        course: 'Graduação em Sistemas para Internet (Cursando)',
        institution: 'UEG – Universidade Estadual de Goiás',
        period: ''
      },
      {
        course: 'Ensino Médio Completo',
        institution: 'CEPI-MABEVE (Antigo Colégio Estadual Maria Benedita Velozo)',
        period: '2020 – 2022'
      }
    ],
    certifications: ['CPA', 'CPRO-R'],
    languages: ['Inglês básico – certificado de 120 horas'],
    contact: {
      email: 'jvictorfalves@gmail.com',
      phone: '(64) 99918-8890',
      linkedin: 'https://www.linkedin.com/in/jo%C3%A3o-victor-fernandes-alves-7a7606278/'
    }
  }

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
          }
        })
      },
      {
        threshold: 0.18
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-gradient"></div>
        <div className="hero-grid"></div>

        <nav className="navbar container fade-up delay-1">
          <div className="brand">
            <span>JV</span>
          </div>

          <div className="nav-links">
            <a href="#sobre">Sobre</a>
            <a href="#experiencia">Experiência</a>
            <a href="#formacao">Formação</a>
            <a href="#contato">Contato</a>
          </div>
        </nav>

        <div className="hero-content container">
          <div className="hero-left fade-up delay-2">

            <h1>{profile.name}</h1>

            <p className="hero-role">{profile.role}</p>

            <p className="hero-summary">
              Perfil com foco em relacionamento com clientes, organização, comunicação,
              atendimento e desenvolvimento profissional no ambiente bancário.
            </p>

            <div className="hero-actions">
              <a href="#contato" className="btn btn-primary">
                Entrar em contato
              </a>

              <a href="#experiencia" className="btn btn-ghost">
                Ver experiência
              </a>
            </div>
          </div>

          <div className="hero-right fade-up delay-3">
            <div className="profile-card">
              <div className="profile-glow"></div>

              <div className="avatar">
                <img src="/foto-perfil.jpeg" alt="Foto de João Victor Fernandes Alves" />
              </div>

              <div className="mini-info">
                <strong>Mercado Financeiro | Área Comercial</strong>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        <section id="sobre" className="section container reveal">
          <div className="section-heading">
            <span className="section-badge">Sobre</span>
            <h2>Resumo profissional</h2>
          </div>

          <div className="card card-large">
            <p>{profile.summary}</p>
          </div>
        </section>

        <section id="experiencia" className="section container reveal">
          <div className="section-heading">
            <span className="section-badge">Experiência</span>
            <h2>Trajetória profissional</h2>
          </div>

          <div className="card timeline-card">
            <div className="timeline-header">
              <div>
                <h3>{profile.experience.title}</h3>
                <p className="company">{profile.experience.company}</p>
              </div>

              <span className="period">{profile.experience.period}</span>
            </div>

            <ul className="custom-list">
              {profile.experience.activities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="formacao" className="section container reveal">
          <div className="section-heading">
            <span className="section-badge">Qualificações</span>
            <h2>Formação e desenvolvimento</h2>
          </div>

          <div className="grid-two">
            <div className="card">
              <h3 className="card-title">Formação</h3>

              <div className="info-stack">
                {profile.education.map((item, index) => (
                  <div className="stack-item" key={index}>
                    <strong>{item.course}</strong>
                    <p>{item.institution}</p>
                    {item.period && <span className="item-period">{item.period}</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="card-title">Certificações</h3>

              <ul className="custom-list compact">
                {profile.certifications.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h3 className="card-title spacing-top">Idiomas</h3>

              <ul className="custom-list compact">
                {profile.languages.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contato" className="section container reveal">
          <div className="section-heading">
            <span className="section-badge">Contato</span>
            <h2>Vamos conversar</h2>
          </div>

          <div className="contact-box">

            <div className="contact-actions">
              <a href={`mailto:${profile.contact.email}`} className="btn btn-dark">
                Email
              </a>

              <a
                href={`https://wa.me/55${profile.contact.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-dark"
              >
                WhatsApp
              </a>

              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-dark"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App