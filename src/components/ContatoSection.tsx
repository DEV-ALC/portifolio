import {
  FaArrowUpRightFromSquare,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";

export default function ContatoSection() {
  return (
    <section id="contato" className="contact-section page-width">
      <div className="contact-card">
        <span className="section-kicker">03 / CONTATO</span>
        <div className="contact-layout">
          <div>
            <h2>
              Tem uma ideia?
              <br />
              <em>Vamos conversar.</em>
            </h2>
            <p>
              Estou aberto a oportunidades, parcerias e boas conversas sobre
              tecnologia.
            </p>
          </div>
          <a
            className="button button-primary"
            href="mailto:henriquesantos1703m@gmail.com"
          >
            Me mande um e-mail <FaArrowUpRightFromSquare />
          </a>
        </div>
        <div className="social-links">
          <a href="mailto:henriquesantos1703m@gmail.com">
            <FaEnvelope /> henriquesantos1703m@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/henrique-3967a418a"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin /> LinkedIn <FaArrowUpRightFromSquare />
          </a>
          <a href="https://github.com/DEV-ALC" target="_blank" rel="noreferrer">
            <FaGithub /> GitHub <FaArrowUpRightFromSquare />
          </a>
        </div>
      </div>
    </section>
  );
}
