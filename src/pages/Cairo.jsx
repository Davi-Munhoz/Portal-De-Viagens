import piramidesGize from '../img/Pirâmides de Gizé.jpg';
import esfingeGize from '../img/Esfinge de Gizé.jpg';
import museuEgipcio from '../img/Museu Egípcio.jpg';
import rioNilo from '../img/Rio Nilo.jpg';
import arqueologia from '../img/Arqueologia.jpg';
import culinariaEgipcia from '../img/Culinária Egípcia.jpg';
import passeioDeserto from '../img/Passeio no Deserto.jpg';
import mercadoKhan from '../img/Mercado Khan.jpg';
import fotoCairo from '../img/cairo.jpg';

export default function Cairo() {
  return (
    <div className="home-page">
      <section className="welcome-section">
        <div className="welcome-title-img">
          <img src={fotoCairo} alt="Cairo" className="title-img" />
          <div>
            <h1>Cairo</h1>
            <p>A Porta do Deserto, onde história milenar e modernidade se encontram.</p>
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Principais Atrações</h2>
        <div className="attractions-list">
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🔺 Pirâmides de Gizé</h3>
              <p>As estruturas mais icônicas do Egito e uma das sete maravilhas antigas</p>
            </div>
            <img src={piramidesGize} alt="Pirâmides de Gizé" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🗿 Esfinge de Gizé</h3>
              <p>Monumento enigmático com corpo de leão e rosto humano</p>
            </div>
            <img src={esfingeGize} alt="Esfinge de Gizé" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🏛️ Museu Egípcio</h3>
              <p>Lar de milhares de artefatos da era dos faraós</p>
            </div>
            <img src={museuEgipcio} alt="Museu Egípcio" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🚢 Rio Nilo</h3>
              <p>Navegue pelo rio mais famoso do mundo e descubra a história viva do Egito</p>
            </div>
            <img src={rioNilo} alt="Rio Nilo" className="attraction-img" />
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Experiências Únicas</h2>
        <div className="experiences-grid">
          <div className="experience-card">
            <h3>🏺 Arqueologia</h3>
            <img src={arqueologia} alt="Arqueologia" className="experience-img" />
            <p>Visite sítios arqueológicos e descubra tesouros antigos</p>
          </div>
          <div className="experience-card">
            <h3>🍲 Culinária Egípcia</h3>
            <img src={culinariaEgipcia} alt="Culinária Egípcia" className="experience-img" />
            <p>Saboreie pratos tradicionais nos mercados e restaurantes locais</p>
          </div>
          <div className="experience-card">
            <h3>🐪 Passeio no Deserto</h3>
            <img src={passeioDeserto} alt="Passeio no Deserto" className="experience-img" />
            <p>Aventure-se pelas dunas em um safari pelo deserto</p>
          </div>
          <div className="experience-card">
            <h3>🛍️ Mercado Khan</h3>
            <img src={mercadoKhan} alt="Mercado Khan" className="experience-img" />
            <p>Explore o famoso bazar com suas especiarias e artesanato</p>
          </div>
        </div>
      </section>
    </div>
  );
}