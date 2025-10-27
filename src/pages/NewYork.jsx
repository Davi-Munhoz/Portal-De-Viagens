import estatuaLiberdade from '../img/estatua-liberdade.jpg';
import timesSquare from '../img/Times-Square.jpg';
import centralPark from '../img/Central-Park.jpg';
import empireState from '../img/Empire-State.jpg';
import broadway from '../img/Broadway.jpg';
import gastronomiaNY from '../img/Gastronomia nova york.jpg';
import museusNY from '../img/Museus nova york.jpg';
import comprasNY from '../img/Compras nova york.jpeg';
import fotoNY from '../img/nova york.jpg';

export default function NewYork() {
  return (
    <div className="home-page">
      <section className="welcome-section">
        <div className="welcome-title-img">
          <img src={fotoNY} alt="Nova York" className="title-img" />
          <div>
            <h1>Nova York</h1>
            <p>A cidade que nunca dorme, repleta de energia, cultura e diversidade.</p>
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Principais Atrações</h2>
        <div className="attractions-list">
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🗽 Estátua da Liberdade</h3>
              <p>Símbolo da liberdade americana, localizada na Liberty Island</p>
            </div>
            <img src={estatuaLiberdade} alt="Estátua da Liberdade" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🌆 Times Square</h3>
              <p>Coração pulsante da cidade com luzes e energia únicas</p>
            </div>
            <img src={timesSquare} alt="Times Square" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🌳 Central Park</h3>
              <p>Oásis verde no meio da selva de concreto</p>
            </div>
            <img src={centralPark} alt="Central Park" className="attraction-img" />
          </div>
          <div className="attraction-box">
            <div className="attraction-text">
              <h3>🏙️ Empire State</h3>
              <p>Vista deslumbrante de Manhattan a partir do topo icônico</p>
            </div>
            <img src={empireState} alt="Empire State" className="attraction-img" />
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <h2>Experiências Únicas</h2>
        <div className="experiences-grid">
          <div className="experience-card">
            <h3>🎭 Broadway</h3>
            <img src={broadway} alt="Broadway" className="experience-img" />
            <p>Assista aos melhores espetáculos do teatro musical mundial</p>
          </div>
          <div className="experience-card">
            <h3>🍕 Gastronomia</h3>
            <img src={gastronomiaNY} alt="Gastronomia" className="experience-img" />
            <p>Explore a diversidade culinária dos bairros nova-iorquinos</p>
          </div>
          <div className="experience-card">
            <h3>🎨 Museus</h3>
            <img src={museusNY} alt="Museus" className="experience-img" />
            <p>Visite o MoMA, Met e outros museus de classe mundial</p>
          </div>
          <div className="experience-card">
            <h3>🛍️ Compras</h3>
            <img src={comprasNY} alt="Compras" className="experience-img" />
            <p>Das lojas da Fifth Avenue aos mercados do Brooklyn</p>
          </div>
        </div>
      </section>
    </div>
  );
}