import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import "./Escaners.css";

const ESCANERES = [
  {
    id: 1,
    nombre: "Escaner Fujitsu",
    modelo: "Modelo: FI-7260",
    precio: 7000,
    img: "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7260-2.jpg",
  },
  {
    id: 2,
    nombre: "Escaner Fujitsu",
    modelo: "Modelo: FI-7800",
    precio: 8500,
    img: "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7280-2.jpg",
  },
  {
    id: 3,
    nombre: "Escaner Fujitsu",
    modelo: "Modelo: FI-7600",
    precio: 7900,
    img: "https://intecsa.com.bo/wp-content/uploads/2024/07/FI7600-2.jpg",
  },
  {
    id: 4,
    nombre: "Escaner Fujitsu fi-7160",
    modelo: "Modelo: FI-7160",
    precio: 5400,
    img: "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7260-2.jpg",
  },
  {
    id: 5,
    nombre: "Escaner Fujitsu fi-7280",
    modelo: "Modelo: FI-7280",
    precio: 6800,
    img: "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7280-2.jpg",
  },
];

export default function Escaners() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const irAComprar = (item) => {
    navigate("/comprar", {
      state: {
        producto: {
          nombre: item.nombre,
          precio: item.precio,
        },
      },
    });
  };

  return (
    <div className="fondoEscaners py-4">
      <div className="container">
        <div
          className="mx-auto bg-white rounded p-3 shadow formato1"
          style={{ maxWidth: "560px" }}
        >
          <Carousel activeIndex={index} onSelect={handleSelect} interval={null}>
            {ESCANERES.map((esc) => (
              <Carousel.Item key={esc.id}>
                <img
                  className="d-block w-100 mx-auto"
                  src={esc.img}
                  alt={esc.nombre}
                  style={{ height: "280px", objectFit: "contain" }}
                />
                <div className="text-center mt-2">
                  <h5 className="mb-1">{esc.nombre}</h5>
                  <p className="text-muted small mb-2">{esc.modelo}</p>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>

          <div className="text-center mt-2">
            <button
              type="button"
              className="btn btn-primary px-4"
              onClick={() => irAComprar(ESCANERES[index])}
            >
              Comprar
            </button>
          </div>
        </div>

        <div className="mt-4">
          <Link to="/" className="btn btn-warning">
            Volver a la pagina Principal
          </Link>
        </div>
      </div>
    </div>
  );
}