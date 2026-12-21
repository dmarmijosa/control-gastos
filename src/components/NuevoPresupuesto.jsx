import { useState } from "react";
import MensajePresupuestoInvalido from "./Mensaje";
import { convertirACentimos } from "../presupuesto.js";

const formatoImporte = new Intl.NumberFormat("es-ES", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const NuevoPresupuesto = () => {
  const [importeEscrito, setImporteEscrito] = useState("");
  const [presupuestoEnCentimos, setPresupuestoEnCentimos] = useState(null);
  const [mostrarError, setMostrarError] = useState(false);

  const guardarPresupuesto = (evento) => {
    evento.preventDefault();
    const importeEnCentimos = convertirACentimos(importeEscrito);
    setMostrarError(importeEnCentimos === null);
    if (importeEnCentimos !== null) {
      setPresupuestoEnCentimos(importeEnCentimos);
    }
  };

  return (
    <div className="contenedor-presupuesto contenedor sombra">
      <form onSubmit={guardarPresupuesto} className="formulario">
        <div className="campo">
          <label htmlFor="nuevo-presupuesto">Definir presupuesto</label>
          <input
            className="nuevo-presupuesto"
            type="text"
            inputMode="decimal"
            name="presupuesto"
            id="nuevo-presupuesto"
            placeholder="Añade tu presupuesto"
            value={importeEscrito}
            aria-invalid={mostrarError}
            aria-describedby={mostrarError ? "error-presupuesto" : undefined}
            onChange={(evento) => {
              setImporteEscrito(evento.target.value);
              setMostrarError(false);
            }}
          />
        </div>
        <input type="submit" value="Guardar presupuesto" />
        {mostrarError && <MensajePresupuestoInvalido />}
        <p role="status">
          {presupuestoEnCentimos !== null &&
            `Presupuesto actual: ${formatoImporte.format(presupuestoEnCentimos / 100)}`}
        </p>
      </form>
    </div>
  );
};

export default NuevoPresupuesto;
