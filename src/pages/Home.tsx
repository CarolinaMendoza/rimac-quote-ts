import LeadForm from '../components/LeadForm/LeadForm';
import './pages.scss';
import pictureHome from "../assets/picture_home.jpg";

export default function Home() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__container">
        {/* Imagen del lado izquierdo */}
        <div className="hero__media">
          <img
            src={pictureHome}
            alt="Persona recibiendo atención médica en casa"
            loading="lazy"
          />
        </div>

        {/* Contenido del lado derecho */}
        <div className="hero__content">
          <span className="hero__badge">Seguro Salud Flexible</span>
          <h1 id="hero-title" className="hero__title">
            Creado para ti y tu familia
          </h1>
          <p className="hero__desc">
            Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra asesoría, 100% online.
          </p>
          
          {/* Formulario */}
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
