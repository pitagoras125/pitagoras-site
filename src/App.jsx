import "./App.css";

import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  Briefcase,
  Building2,
  Users,
  Calculator,
} from "lucide-react";

export default function App() {
  const whatsapp =
    "https://wa.me/5527981224436?text=Olá,%20vim%20pelo%20site%20da%20Pitágoras%20Contabilidade";

  return (
    <main>
      <header className="header">
        <div className="container nav">
          <img
            src="/logo-pitagoras.png"
            alt="Pitágoras"
            className="logo"
          />

          <nav>
            <a href="#inicio">Início</a>
            <a href="#servicos">Serviços</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
          </nav>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="tag">
              <CheckCircle2 size={16} />
              Contabilidade moderna e segura
            </span>

            <h1>
              Sua empresa organizada com uma contabilidade profissional
            </h1>

            <p>
              A Pitágoras Contabilidade oferece soluções completas em
              contabilidade, fiscal, departamento pessoal e consultoria
              empresarial para empresas que desejam crescer com segurança.
            </p>

            <div className="hero-buttons">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                <MessageCircle size={18} />
                Falar pelo WhatsApp
              </a>

              <a href="#servicos" className="btn-outline">
                Conhecer serviços
              </a>
            </div>
          </div>

          <div className="hero-card">
            <div className="card-item">
              <Briefcase />
              <div>
                <h3>Experiência</h3>
                <p>Atendimento profissional e humanizado.</p>
              </div>
            </div>

            <div className="card-item">
              <Calculator />
              <div>
                <h3>Fiscal e Tributário</h3>
                <p>Impostos organizados e planejamento tributário.</p>
              </div>
            </div>

            <div className="card-item">
              <Users />
              <div>
                <h3>Departamento Pessoal</h3>
                <p>Folha, admissões e obrigações trabalhistas.</p>
              </div>
            </div>

            <div className="card-item">
              <Building2 />
              <div>
                <h3>Abertura de Empresas</h3>
                <p>Regularização e abertura empresarial completa.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services" id="servicos">
        <div className="container">
          <div className="title">
            <small>SERVIÇOS</small>

            <h2>Soluções completas para sua empresa</h2>
          </div>

          <div className="services-grid">
            <div className="service">
              <Calculator />

              <h3>Contabilidade</h3>

              <p>
                Gestão contábil completa para empresas de todos os portes.
              </p>
            </div>

            <div className="service">
              <Users />

              <h3>Departamento Pessoal</h3>

              <p>
                Folha de pagamento, admissões e obrigações trabalhistas.
              </p>
            </div>

            <div className="service">
              <Building2 />

              <h3>Abertura de Empresas</h3>

              <p>
                Constituição, alteração e regularização empresarial.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="container contact-box">
          <div>
            <h2>Entre em contato</h2>

            <div className="contact-item">
              <Phone size={18} />
              <span>(27) 98122-4436</span>
            </div>

            <div className="contact-item">
              <Mail size={18} />
              <span>contato@pitagorascontabilidade.com.br</span>
            </div>

            <div className="contact-item">
              <MapPin size={18} />
              <span>
                Rua Gumercindo Faria, 26, Centro, Barra de São Francisco - ES
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          © 2026 Pitágoras Contabilidade. Todos os direitos reservados.
        </div>
      </footer>

      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
      >
        <MessageCircle size={30} />
      </a>
    </main>
  );
}