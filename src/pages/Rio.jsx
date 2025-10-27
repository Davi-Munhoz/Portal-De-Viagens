import cristoRedentor from '../img/Cristo-Redentor.jpg';
import paoAcucar from '../img/Pão-AçúCar.jpg';
import copacabana from '../img/Copacabana.jpg';
import lapa from '../img/lapa.jpg';
import carnaval from '../img/Carnaval.jpg';
import gastronomiaBrasileira from '../img/Gastronomia brasileira.jpg';
import praiasBrasileiras from '../img/Praias brasileiras.jpg';
import samba from '../img/Samba.jpg';
import fotoRio from '../img/rio de janeiro.jpg';

export default function Rio() {
  return (
    <div className="home-page">
      <section className="welcome-section">
        <div className="welcome-title-img">
          <img src={fotoRio} alt="Rio de Janeiro" className="title-img" />
          <div>
            <h1>Rio de Janeiro</h1>
            <p>A Cidade Maravilhosa, onde a natureza encontra a cultura brasileira.</p>
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Principais Atrações</h2>
        <div className="attractions-list">
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>✝️ Cristo Redentor</h3>
              <p>Uma das sete maravilhas do mundo moderno, com vista incrível da cidade</p>
            </div>
            <img src={cristoRedentor} alt="Cristo Redentor" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🚠 Pão de AçúCar</h3>
              <p>Passeio de bondinho com vistas deslumbrantes da Baía de Guanabara</p>
            </div>
            <img src={paoAcucar} alt="Pão de AçúCar" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🏖️ Copacabana</h3>
              <p>Praia icônica com orla vibrante e pôr do sol inesquecível</p>
            </div>
            <img src={copacabana} alt="Copacabana" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🎵 Lapa</h3>
              <p>Centro boêmio com vida noturna intensa e música ao vivo</p>
            </div>
            <img src={lapa} alt="Lapa" className="attraction-img" />
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Experiências Únicas</h2>
        <div className="experiences-grid">
          <div className="experience-card">
            <h3>🎭 Carnaval</h3>
            <img src={carnaval} alt="Carnaval" className="experience-img" />
            <p>A maior festa do mundo com desfiles e blocos de rua</p>
          </div>
          <div className="experience-card">
            <h3>🥘 Gastronomia</h3>
            <img src={gastronomiaBrasileira} alt="Gastronomia" className="experience-img" />
            <p>Da feijoada aos petiscos de praia, sabores únicos</p>
          </div>
          <div className="experience-card">
            <h3>🌅 Praias</h3>
            <img src={praiasBrasileiras} alt="Praias" className="experience-img" />
            <p>Ipanema, Leblon e outras praias paradisíacas</p>
          </div>
          <div className="experience-card">
            <h3>🎶 Samba</h3>
            <img src={samba} alt="Samba" className="experience-img" />
            <p>Rodas de samba e shows nos bares tradicionais</p>
          </div>
        </div>
      </section>
    </div>
  );
}