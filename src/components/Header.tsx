import { FaMoon, FaSun } from "react-icons/fa";
interface Props {
  temaEscuro: boolean;
  alternarTema: () => void;
}

export default function Header({ temaEscuro, alternarTema }: Props) {
  return (
    <header className="topbar">
      <a className="brand" href="#inicio" aria-label="Alcemir Henrique, início">
        <span className="brand-mark">A.</span>
        <span>
          Alcemir Henrique<small>Desenvolvedor de software</small>
        </span>
      </a>
      <nav aria-label="Navegação principal">
        <a href="#sobre">Sobre</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </nav>
      <button
        className="theme-toggle"
        onClick={alternarTema}
        aria-label={temaEscuro ? "Ativar tema claro" : "Ativar tema escuro"}
      >
        {temaEscuro ? <FaSun /> : <FaMoon />}
      </button>
    </header>
  );
}
