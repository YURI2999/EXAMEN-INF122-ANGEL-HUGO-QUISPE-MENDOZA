import "./Contactanos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPaperPlane,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import {
  faWhatsapp,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";

const Contactanos = () => {
  return (
    <div className="container">
      <div>
        <div className="container-cont">
          <h4 className="cont-titulo">Sucursales</h4>
          <div className="cont-direccion">
            <p>Cotacota - oficina 767</p>
          </div>
          <div className="cont-direccion">
            <p>Los Pinos - oficina 345</p>
          </div>
          <div className="cont-direccion">
            <p>La Paz - Bolivia</p>
          </div>
        </div>

        <div className="container-cont">
          <h4 className="cont-titulo">Contactanos</h4>
          <div className="cont-detalle">
            <h5 className="detalle-titulo">Redes</h5>
            <a href="#!" rel="noreferrer">
              <h1>
                <FontAwesomeIcon icon={faPaperPlane} />
              </h1>
            </a>
            <a href="#!" rel="noreferrer">
              <h1>
                <FontAwesomeIcon icon={faInstagram} />
              </h1>
            </a>
            <a href="#!" rel="noreferrer">
              <h1>
                <FontAwesomeIcon icon={faTiktok} />
              </h1>
            </a>
          </div>
          <div className="cont-detalle">
            <h5 className="detalle-titulo">WhatsApp</h5>
            <a href="#!" rel="noreferrer">
              <h1>
                <FontAwesomeIcon icon={faWhatsapp} />
              </h1>
            </a>
          </div>
          <div className="cont-detalle">
            <h5 className="detalle-titulo">Email</h5>
            <p className="p-email">
              <h1>
                <FontAwesomeIcon icon={faEnvelope} />
              </h1>
              pdvp.com@gmail.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contactanos;