import { FaTrophy } from "react-icons/fa";

const especialidades = [
  "Diagnóstico técnico e entendimento de regras de negócio",
  "Aplicações web e fluxos offline-first",
  "Integração de sistemas, APIs, pagamentos e hardware",
  "Automação de entregas, observabilidade e ferramentas para desenvolvimento",
];

const gruposTecnologia = [
  {
    nome: "Linguagens e aplicações",
    itens: "TypeScript, JavaScript, React, Node.js, C#, Dart, Flutter, Go, PHP",
  },
  {
    nome: "Dados",
    itens: "Oracle, PostgreSQL, MySQL, Cloudflare D1, Firebase",
  },
  {
    nome: "Cloud e engenharia",
    itens:
      "Docker, Git, GitHub Actions, Cloudflare Workers, Vercel, Google Cloud Run",
  },
];

export default function SobreSection() {
  return (
    <section id="sobre" className="section page-width">
      <div className="section-heading">
        <span className="section-kicker">01 / SOBRE</span>
        <h2>
          Engenharia com
          <br />
          foco no <em>negócio.</em>
        </h2>
      </div>
      <div className="about-content">
        <p className="about-intro">
          Atuo com sistemas web e automação comercial.
        </p>
        <p className="about-body">
          Acompanho o desenvolvimento da análise à publicação. Em sistemas
          corporativos, priorizo dados íntegros, estabilidade e manutenção
          segura.
        </p>

        <div className="profile-details">
          <section className="detail-group" aria-labelledby="specialties-title">
            <h3 id="specialties-title">Especialidades</h3>
            <ul className="specialty-list">
              {especialidades.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="detail-group" aria-labelledby="technology-title">
            <h3 id="technology-title">Tecnologias e ferramentas</h3>
            <div className="technology-groups">
              {gruposTecnologia.map((grupo) => (
                <p key={grupo.nome}>
                  <strong>{grupo.nome}</strong>
                  <span>{grupo.itens}</span>
                </p>
              ))}
            </div>
          </section>
        </div>

        <div className="experience-list">
          <article className="experience-item">
            <span className="experience-date">NOV 2025 — ATUAL</span>
            <div>
              <h3>Desenvolvedor Web I</h3>
              <p>
                Atuo no ciclo completo de: análise e definição técnica à
                implementação, revisão e publicação. Evoluo sistemas
                corporativos e legados com C# e bancos relacionais, além de
                desenvolver projetos web com React, TypeScript e Node.js. Também
                automatizo entregas e crio recursos de observabilidade e análise
                de código para apoiar diagnósticos e reduzir riscos do legado
                produção.
              </p>
            </div>
          </article>
          <article className="experience-item">
            <span className="experience-date">EXPERIÊNCIA ANTERIOR</span>
            <div>
              <h3>Desenvolvimento mobile e back-end comercial</h3>
              <p>
                Criei aplicativos comerciais e interfaces de autoatendimento com
                Dart e Flutter. Integrei pagamentos TEF em terminais Gertec,
                desenvolvi APIs fiscais em C# para NF-e, NFC-e e NFS-e e
                conectei o sistema a plataformas como iFood.
              </p>
            </div>
          </article>
        </div>

        <article className="achievement-card">
          <div className="achievement-icon" aria-hidden="true">
            <FaTrophy />
          </div>
          <div className="achievement-copy">
            <span className="achievement-kicker">
              CONQUISTA · HACKATHON 2026
            </span>
            <h3>Hackathon de Desenvolvimento de Software</h3>
            <p>
              Fui líder técnico do grupo: conduzi o entendimento do problema,
              ajudei a planejar a solução e distribuí as tarefas. Também
              apresentei e defendi a proposta perante a banca examinadora.
            </p>
          </div>
          <span className="achievement-place">2º</span>
        </article>
      </div>
    </section>
  );
}
