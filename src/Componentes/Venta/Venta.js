import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function Venta() {
  const location = useLocation();
  const venta = location.state?.venta;

  return (
    <div className="container my-4 text-start">
      <h2 className="fw-bold">Sistema integrado Softtech s.r.l.</h2>
      <h4 className="mt-3">Venta realizada con exito</h4>

      {venta ? (
        <div className="mt-3">
          <p className="mb-1">
            <strong>Cliente:</strong> {venta.nombreCompleto}
          </p>
          <p className="mb-1">
            <strong>Producto:</strong> {venta.producto}
          </p>
          <p className="mb-1">
            <strong>Precio:</strong> {venta.precio} Bs.
          </p>
          <p className="mb-1">
            <strong>Fecha:</strong> {venta.fecha} | <strong>Hora:</strong>{" "}
            {venta.hora}
          </p>
          <p className="mb-1">
            <strong>Vendedor:</strong> {venta.vendedor}
          </p>
          <p className="mb-3">
            <strong>Observaciones:</strong> {venta.observaciones}
          </p>
        </div>
      ) : (
        <p className="text-muted mt-3">No hay datos de venta.</p>
      )}

      <Link to="/">Volver a la pagina principal</Link>
    </div>
  );
}