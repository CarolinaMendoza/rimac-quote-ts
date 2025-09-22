// src/pages/Summary.tsx
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./pages.scss";
import { useQuote } from "../context/QuoteContext";

const PEN = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
  maximumFractionDigits: 0,
});

export default function Summary() {
  const nav = useNavigate();
  const { state } = useQuote();

  // Datos del lead (form + user API)
  const tipoDoc = state.lead?.tipoDoc ?? "DNI";
  const documento = state.lead?.documento ?? "";
  const celular = state.lead?.celular ?? "";

  // Nombre completo desde la API de usuario
  const fullName = useMemo(() => {
    const person = state.lead?.person as any | undefined;
    if (!person) return "";
    const name = person.name ?? person.nombre ?? "";
    const last = person.lastName ?? person.apellido ?? "";
    return `${name} ${last}`.trim();
  }, [state.lead?.person]);

  // Plan elegido
  const planName = (state.plan as any)?.name ?? (state.plan as any)?.plan ?? "";
  const planPrice = Number((state.plan as any)?.price ?? 0);

  return (
    <section className="summary" aria-labelledby="summary-title">
      <div className="summary__container">
       
        <button className="plans__back" onClick={() => nav(-1)}>← Volver</button>

        <h2 id="summary-title" className="summary__title">Resumen del seguro</h2>

        <article className="summary__card" aria-labelledby="summary-card-title">
          <div className="summary__card-head">
            <span className="summary__mini">PRECIOS CALCULADOS PARA:</span>
            <h3 id="summary-card-title" className="summary__name">
              {/* pequeño icono persons */}
              <span aria-hidden="true" style={{marginRight: 8}}>👥</span>
              {fullName || "—"}
            </h3>
          </div>

          <hr className="summary__divider" />

          <div className="summary__row">
            <div className="summary__block">
              <div className="summary__label">Responsable de pago</div>
              <div className="summary__line">{tipoDoc}: {documento || "—"}</div>
              <div className="summary__line">Celular: {celular || "—"}</div>
            </div>

            <div className="summary__block">
              <div className="summary__label">Plan elegido</div>
              <div className="summary__line">{planName || "—"}</div>
              <div className="summary__line">
                Costo del Plan: {planPrice ? `${PEN.format(planPrice)} al mes` : "—"}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
