import temploSensoji from '../img/Templo-Senso-ji.jpg';
import shibuyaCrossing from '../img/Shibuya-Crossing.jpg';
import tokyoSkytree from '../img/Tokyo-Skytree.jpg';
import parqueUeno from '../img/Parque-Ueno.jpg';
import gastronomiaJaponesa from '../img/gastronomia japonesa.jpg';
import akihabara from '../img/Akihabara.jpg';
import cerimoniaCha from '../img/Cerimônia do Chá.jpg';
import vidaNoturnaToquio from '../img/Vida Noturna toquio.jpg';
import fotoTokyo from '../img/toquio.jpg';

export default function Tokyo() {
  return (
    <div className="home-page">
      <section className="welcome-section">
        <div className="welcome-title-img">
          <img src={fotoTokyo} alt="Tóquio" className="title-img" />
          <div>
            <h1>Tóquio</h1>
            <p>A cidade do futuro, onde tradição e tecnologia se encontram harmoniosamente.</p>
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Principais Atrações</h2>
        <div className="attractions-list">
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>⛩️ Templo Senso-ji</h3>
              <p>O templo budista mais antigo de Tóquio, localizado em Asakusa</p>
            </div>
            <img src={temploSensoji} alt="Templo Senso-ji" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🚶 Shibuya Crossing</h3>
              <p>O cruzamento mais movimentado do mundo e símbolo do ritmo urbano japonês</p>
            </div>
            <img src={shibuyaCrossing} alt="Shibuya Crossing" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🗼 Tokyo Skytree</h3>
              <p>A torre mais alta do Japão com observatório panorâmico e lojas</p>
            </div>
            <img src={tokyoSkytree} alt="Tokyo Skytree" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🌸 Parque Ueno</h3>
              <p>Famoso por seus museus, zoológico e as cerejeiras na primavera</p>
            </div>
            <img src={parqueUeno} alt="Parque Ueno" className="attraction-img" />
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Experiências Únicas</h2>
        <div className="experiences-grid">
          <div className="experience-card">
            <h3>🍜 Gastronomia Japonesa</h3>
            <img src={gastronomiaJaponesa} alt="Gastronomia Japonesa" className="experience-img" />
            <p>Explore os melhores restaurantes de sushi, ramen e pratos típicos</p>
          </div>
          <div className="experience-card">
            <h3>🎮 Akihabara</h3>
            <img src={akihabara} alt="Akihabara" className="experience-img" />
            <p>Mergulhe no mundo dos games, anime e tecnologia japonesa</p>
          </div>
          <div className="experience-card">
            <h3>🍵 Cerimônia do Chá</h3>
            <img src={cerimoniaCha} alt="Cerimônia do Chá" className="experience-img" />
            <p>Participe de uma tradicional cerimônia do chá japonesa</p>
          </div>
          <div className="experience-card">
            <h3>🏮 Vida Noturna</h3>
            <img src={vidaNoturnaToquio} alt="Vida Noturna" className="experience-img" />
            <p>Descubra os izakayas, karaokês e a vibrante vida noturna de Tóquio</p>
          </div>
        </div>
      </section>
    </div>
  );
}