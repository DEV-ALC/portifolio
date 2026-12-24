import { useEffect, useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import SobreSection from "./components/SobreSection";
import ProjetosSection from "./components/ProjetosSection";
import ContatoSection from "./components/ContatoSection";

function App() {
  const [temaEscuro, setTemaEscuro] = useState(() => {
    const salvo = localStorage.getItem("tema");
    return salvo ? salvo === "escuro" : true;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = temaEscuro ? "dark" : "light";
    localStorage.setItem("tema", temaEscuro ? "escuro" : "claro");
  }, [temaEscuro]);

  return (
    <div className="site-shell">
      <Header
        temaEscuro={temaEscuro}
        alternarTema={() => setTemaEscuro((v) => !v)}
      />
      <main>
        <HeroSection />
        <SobreSection />
        <ProjetosSection />
        <ContatoSection />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Alcemir Henrique</span>
      </footer>
    </div>
  );
}
export default App;
