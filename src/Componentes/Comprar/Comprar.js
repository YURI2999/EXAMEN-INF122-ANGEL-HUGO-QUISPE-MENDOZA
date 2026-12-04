import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Comprar() {
  const navigate = useNavigate();
  const location = useLocation();
  const prod = location.state?.producto || {
    nombre: "Escaner Fujitsu",
    precio: 7000,
  };

  const [datos, setDatos] = useState({
    nombreCompleto: "",
    producto: prod.nombre,
    precio: prod.precio,
    fecha: "2025-05-31",
    hora: "15:07",
    vendedor: "",
    observaciones: "Ninguno",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatos((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/venta", { state: { venta: datos } });
  };

  return (
    <div className="container my-4 text-start">
      <h4 className="text-center fw-bold mb-4">DATOS DEL CLIENTE</h4>
      <form onSubmit={handleSubmit}>
        <div className="row mb-3 align-items-center">
          <label className="col-sm-3 col-form-label fw-bold text-sm-end">
            Nombre completo
          </label>
          <div className="col-sm-9">
            <input
              type="text"
              className="form-control"
              name="nombreCompleto"
              placeholder="Perez Sandoval Pedro"
              value={datos.nombreCompleto}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-3 col-form-label fw-bold text-sm-end">
            Producto
          </label>
          <div className="col-sm-9">
            <input
              type="text"
              className="form-control"
              name="producto"
              value={datos.producto}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-3 col-form-label fw-bold text-sm-end">
            Precio
          </label>
          <div className="col-sm-9">
            <input
              type="number"
              className="form-control"
              name="precio"
              value={datos.precio}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-3 col-form-label fw-bold text-sm-end">
            Fecha
          </label>
          <div className="col-sm-4">
            <input
              type="date"
              className="form-control"
              name="fecha"
              value={datos.fecha}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-3 col-form-label fw-bold text-sm-end">
            Hora
          </label>
          <div className="col-sm-9">
            <input
              type="time"
              className="form-control"
              name="hora"
              value={datos.hora}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-3 col-form-label fw-bold text-sm-end">
            Nombre del vendedor
          </label>
          <div className="col-sm-9">
            <input
              type="text"
              className="form-control"
              name="vendedor"
              placeholder="Oscar"
              value={datos.vendedor}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row mb-4 align-items-center">
          <label className="col-sm-3 col-form-label fw-bold text-sm-end">
            Observaciones
          </label>
          <div className="col-sm-9">
            <input
              type="text"
              className="form-control"
              name="observaciones"
              value={datos.observaciones}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/Escaners")}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn-danger">
            Aceptar
          </button>
        </div>
      </form>
    </div>
  );
}