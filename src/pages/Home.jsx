import heroImg from "../img/home-page.jpg";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="home-page">
            <section className="welcome-section">
                <div className="welcome-text">
                    <h1>Bem-vindo ao Portal de Viagens</h1>
                    <p>Explore destinos incríveis ao redor do mundo!</p>
                </div>
                <img src={heroImg} alt="Viagem ao redor do mundo" loading="lazy" />
            </section>

            <section className="destinations-section">
                <h2>Destinos em Destaque</h2>
                <div className="destinations-grid">
                    <Link to="/paris" className="destination-card">
                        <div className="destination-thumb-title">
                          <h3>🗼 Paris</h3>
                        </div>
                        <p>A Cidade da Luz, famosa por sua arte, cultura e gastronomia.</p>
                    </Link>
                    <Link to="/rio" className="destination-card">
                        <div className="destination-thumb-title">
                          
                          <h3>🏖️ Rio de Janeiro</h3>
                        </div>
                        <p>A Cidade Maravilhosa, conhecida por suas praias e o Cristo Redentor.</p>
                    </Link>
                    <Link to="/newyork" className="destination-card">
                        <div className="destination-thumb-title">
                          
                          <h3>🗽 Nova York</h3>
                        </div>
                        <p>A cidade que nunca dorme, repleta de atrações icônicas e diversidade cultural.</p>
                    </Link>
                    <Link to="/cairo" className="destination-card">
                        <div className="destination-thumb-title">
                          
                          <h3>🗿 Cairo</h3>
                        </div>
                        <p>A Porta do Deserto, lar das antigas pirâmides e rica história egípcia.</p>
                    </Link>
                    <Link to="/tokyo" className="destination-card">
                        <div className="destination-thumb-title">
                          
                          <h3>⛩️ Tokyo</h3>
                        </div>
                        <p>A metrópole futurista do Japão, onde tradição encontra modernidade.</p>
                    </Link>
                </div>
            </section>
        </div>
    );
}