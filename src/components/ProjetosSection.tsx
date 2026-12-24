import { FaArrowUpRightFromSquare } from "react-icons/fa6";
interface Projeto {
  nome: string;
  descricao: string;
  tags: string[];
  link: string;
  numero: string;
}
const projetos: Projeto[] = [
  {
    numero: "01",
    nome: "Carteira Despesas",
    descricao:
      "Aplicativo multiplataforma para organizar as finanças pessoais e acompanhar despesas.",
    tags: ["TypeScript", "Capacitor", "Firebase"],
    link: "https://github.com/DEV-ALC/despesas-app",
  },
  {
    numero: "02",
    nome: "Cardápio comercial",
    descricao:
      "Gestão de produtos e pedidos para restaurantes, publicada em infraestrutura edge.",
    tags: ["React", "Cloudflare Workers", "D1"],
    link: "https://github.com/DEV-ALC/cardapio",
  },
  {
    numero: "03",
    nome: "AgroRegistro",
    descricao:
      "Aplicação full stack para cadastro e gerenciamento de agricultores.",
    tags: ["React", "TypeScript", "CRUD"],
    link: "https://github.com/DEV-ALC/AgroRegisto",
  },
  {
    numero: "04",
    nome: "Automação comercial",
    descricao:
      "Sistema de vendas, comandas, checkout e pagamentos para desktop e mobile.",
    tags: ["Flutter", "Pagamentos", "Desktop"],
    link: "",
  },
  {
    numero: "05",
    nome: "Automação com balança",
    descricao:
      "Integração comercial com impressoras e fluxos de autoatendimento.",
    tags: ["Hardware", "Integração", "Flutter"],
    link: "",
  },
  {
    numero: "06",
    nome: "Impact Graph",
    descricao:
      "Análise estática e mapeamento de dependências para avaliar mudanças em bases legadas.",
    tags: ["DevEx", "GitHub Actions", "Pipelines"],
    link: "",
  },
  {
    numero: "07",
    nome: "Automação com Go",
    descricao:
      "Utilitários concorrentes para coleta de backups via FTP e extração automatizada de dados de produtos.",
    tags: ["Concorrência", "FTP", "Scraping"],
    link: "",
  },
];
export default function ProjetosSection() {
  return (
    <section id="projetos" className="projects-section">
      <div className="page-width">
        <div className="projects-heading">
          <div>
            <span className="section-kicker">02 / TRABALHOS SELECIONADOS</span>
            <h2>
              Feito para <em>funcionar.</em>
            </h2>
          </div>
          <p>Produtos comerciais, ferramentas técnicas e projetos pessoais.</p>
        </div>
        <div className="project-grid">
          {projetos.map((p) => (
            <article className="project-card" key={p.nome}>
              <div className="project-top">
                <span>{p.numero}</span>
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir ${p.nome} no GitHub`}
                  >
                    <FaArrowUpRightFromSquare />
                  </a>
                ) : (
                  <span className="private-repo">Repositório privado</span>
                )}
              </div>
              <h3>{p.nome}</h3>
              <p>{p.descricao}</p>
              <div className="project-tags">
                {p.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {p.link && (
                <a
                  className="project-link"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver repositório <FaArrowUpRightFromSquare />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
