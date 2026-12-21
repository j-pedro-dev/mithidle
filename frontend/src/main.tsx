import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <main className="shell">
      <header>
        <div className="brand"><span className="sigil">✦</span><span>MITH<b>IDLE</b></span></div>
        <span className="badge">PRÓLOGO · GRÉCIA</span>
      </header>
      <section className="hero">
        <div className="copy">
          <p className="eyebrow">UM MUNDO DE MITOS, NO SEU RITMO</p>
          <h1>Uma jornada<br/><em>entre lendas.</em></h1>
          <p className="intro">Reúna heróis, explore histórias antigas e construa sua própria lenda. Seu mundo continua mesmo quando você descansa.</p>
          <a className="button" href="#jornada">O mundo está despertando <span>↗</span></a>
          <p className="note">PRÉVIA DE DESENVOLVIMENTO · SEM COMPRAS</p>
        </div>
        <div className="scene" aria-label="Ilustração pixel art de um templo grego ao entardecer">
          <div className="sun"/><div className="mountain m1"/><div className="mountain m2"/>
          <div className="temple"><div className="roof"/><div className="columns"><i/><i/><i/><i/><i/></div><div className="base"/></div>
          <span className="star s1">✦</span><span className="star s2">✧</span>
          <span className="scene-label">MONTE OLIMPO <span>01 / 08</span></span>
        </div>
      </section>
      <section id="jornada" className="features">
        <article><span>01</span><h2>Reúna sua equipe</h2><p>Encontre figuras lendárias da mitologia grega.</p></article>
        <article><span>02</span><h2>Parta em missão</h2><p>Seus companheiros seguem explorando por você.</p></article>
        <article><span>03</span><h2>Volte mais forte</h2><p>Retome a jornada e descubra o que mudou.</p></article>
      </section>
      <footer><span>MITHIDLE <small>· UMA EXPERIÊNCIA EM CONSTRUÇÃO</small></span><span>WIKI EM PREPARAÇÃO</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
