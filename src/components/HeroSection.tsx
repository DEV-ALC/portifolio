import { FaArrowDown, FaGithub } from "react-icons/fa";
export default function HeroSection() {
  return (
    <section id="inicio" className="hero page-width">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> Desenvolvedor Web
        </div>
        <h1>
          Evoluindo sistemas corporativos e <em>legados.</em>
        </h1>
        <p className="hero-lead">
          Sou <strong>Alcemir Henrique</strong>, desenvolvedor web. Atuo na
          manutenção e modernização de sistemas corporativos e legados,
          compreendendo as regras do negócio e os impactos das mudanças para
          evoluir as aplicações sem comprometer as operações existentes.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projetos">
            Explorar projetos <FaArrowDown />
          </a>
          <a
            className="button button-quiet"
            href="https://github.com/DEV-ALC"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> GitHub
          </a>
        </div>
        <div className="hero-meta">
          <span>Engenharia de Software · UFR · 6º semestre</span>
        </div>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame">
          <img src="/image.png" alt="Alcemir Henrique" />
        </div>
        <div className="portrait-note">
          <span className="note-icon">✳</span>
          <span>
            Engenharia ponta a ponta<small>Do domínio ao deploy</small>
          </span>
        </div>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
      </div>
    </section>
  );
}
