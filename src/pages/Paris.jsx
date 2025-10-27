import torreEiffel from '../img/torre-eiffel.jpg';
import museuLouvre from '../img/museu-louvre.jpg';
import catedralNotreDame from '../img/catedral-notreDame.jpg';
import champsElysees from '../img/Champs-Élysées.jpg';
import degustacaoVinhos from '../img/degustação de vinhos.jpeg';
import tourArtistico from '../img/tour artistico.jpg';
import gastronomiaFrancesa from '../img/gastronomia francesa.jpg';
import vidaNoturna from '../img/vida noturna paris.jpg';
import fotoParis from '../img/Paris.jpg';

export default function Paris() {
  return (
    <div className="home-page">
      <section className="welcome-section">
        <div className="welcome-title-img">
          <img src={fotoParis} alt="Paris" className="title-img" />
          <h1>Paris</h1>
        </div>
        <p>A Cidade da Luz, famosa por sua arte, cultura e gastronomia.</p>
      </section>

      <section className="destinations-section">
        <h2>Principais Atrações</h2>
        <div className="attractions-list">
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🗼 Torre Eiffel</h3>
              <p>O símbolo mais icônico de Paris, oferecendo vistas panorâmicas da cidade</p>
            </div>
            <img src={torreEiffel} alt="Torre Eiffel" className="attraction-img" loading="lazy" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🏛️ Museu do Louvre</h3>
              <p>O maior museu do mundo, abrigando a Mona Lisa e milhares de obras-primas</p>
            </div>
            <img src={museuLouvre} alt="Museu do Louvre" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>⛪ Catedral de Notre-Dame</h3>
              <p>Arquitetura gótica impressionante no coração da Île de la Cité</p>
            </div>
            <img src={catedralNotreDame} alt="Catedral de Notre-Dame" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🛍️ Champs-Élysées</h3>
              <p>A avenida mais famosa do mundo, repleta de lojas e cafés elegantes</p>
            </div>
            <img src={champsElysees} alt="Champs-Élysées" className="attraction-img" />
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Experiências Únicas</h2>
        <div className="experiences-grid">
          <div className="experience-card">
            <h3>🍷 Degustação de Vinhos</h3>
            <img src={degustacaoVinhos} alt="Degustação de Vinhos" className="experience-img" />
            <p>Explore as melhores caves de vinho e aprenda sobre a cultura vinícola francesa</p>
          </div>
          <div className="experience-card">
            <h3>🎨 Tour Artístico</h3>
            <img src={tourArtistico} alt="Tour Artístico" className="experience-img" />
            <p>Visite ateliês de artistas e galerias exclusivas em Montmartre</p>
          </div>
          <div className="experience-card">
            <h3>🍽️ Gastronomia Francesa</h3>
            <img src={gastronomiaFrancesa} alt="Gastronomia Francesa" className="experience-img" />
            <p>Desfrute de refeições em restaurantes estrelados e bistrôs tradicionais</p>
          </div>
          <div className="experience-card">
            <h3>🎭 Vida Noturna</h3>
            <img src={vidaNoturna} alt="Vida Noturna" className="experience-img" />
            <p>Explore os charmosos cafés, bares e shows noturnos da cidade</p>
          </div>
        </div>
      </section>
    </div>
  );
}