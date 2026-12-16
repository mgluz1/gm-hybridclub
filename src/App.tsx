import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Manifesto } from "./components/Manifesto";
import { Metodo } from "./components/Metodo";
import { ComoFunciona } from "./components/ComoFunciona";
import { ParaQuem } from "./components/ParaQuem";
import { Alunos } from "./components/Alunos";
import { Sobre } from "./components/Sobre";
import { Contato } from "./components/Contato";
import { Footer } from "./components/Footer";
import { useHeadingReveal } from "./components/useHeadingReveal";

export default function App() {
  useHeadingReveal();
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Manifesto />
        <Metodo />
        <ComoFunciona />
        <ParaQuem />
        <Alunos />
        <Sobre />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
