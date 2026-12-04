import React from "react";
import { Link } from "react-router-dom";
import "./Impresoras.css";

const IMPRESORAS = [
  {
    id: 1,
    nombre: "Impresora Matricial",
    modelo: "Modelo: LQ-590II EPSON",
    img: "https://mediaserver.goepson.com/adaptivemedia/rendition?id=bcd513f511704b99dc2ae3eec0ef853797e0a84c&vid=bcd513f511704b99dc2ae3eec0ef853797e0a84c&prid=1200Wx1200H&clid=SAPDAM&prclid=banner&assetDescr=LQ-590II_690x460_1",
  },
  {
    id: 2,
    nombre: "Impresora LaserJet Enterprise",
    modelo: "Modelo: M612dn HP",
    img: "https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-HP-M507-DN-2.jpg",
  },
  {
    id: 3,
    nombre: "Impresora matricial",
    modelo: "Modelo: Epson LQ590II",
    img: "https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-EPSON-DFX-9000-2.jpg",
  },
  {
    id: 4,
    nombre: "Impresora LaserJet Enterprise",
    modelo: "Modelo: M612dn HP",
    img: "https://hpstorecuador.com/cdn/shop/products/HP_7PS86A_1024x1024@2x.jpg?v=1630211036",
  },
  {
    id: 5,
    nombre: "Impresora EcoTank M1180 EPSON, 20",
    modelo: "Modelo: M612dn HP",
    img: "https://mediaserver.goepson.com/adaptivemedia/rendition?id=ddd46569fcf56dd71d406e8f11d036b9215bd0d1&vid=ddd46569fcf56dd71d406e8f11d036b9215bd0d1&prid=1200Wx1200H&clid=SAPDAM&prclid=banner&assetDescr=M1180_690x460_1-botella-T534",
  },
  {
    id: 6,
    nombre: "Impresora LaserJet Enterprise",
    modelo: "Modelo: M612dn HP",
    img: "https://hp.widen.net/content/xjrtwsyaim/png/xjrtwsyaim.png?w=800&h=600&dpi=72&color=ffffff00",
  },
];

export default function Impresoras() {
  return (
    <div className="py-4">
      <div className="container">
        <div className="row g-4">
          {IMPRESORAS.map((imp) => (
            <div className="col-lg-4 formato2" key={imp.id}>
              <div className="card h-100">
                <img
                  src={imp.img}
                  className="card-img-top"
                  alt={imp.nombre}
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{imp.nombre}</h5>
                  <p className="card-text">{imp.modelo}</p>
                  <Link to="/comprar" className="btn btn-primary mt-auto">
                    Comprar
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <Link to="/" className="btn btn-warning">
          Volver a la pagina Principal
        </Link>
      </div>
    </div>
  );
}