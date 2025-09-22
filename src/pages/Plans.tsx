
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./pages.scss";

import { api, PlanDTO } from "../services/api";
import PlanCard from "../components/PlanCard/PlanCard";
import { useQuote } from "../context/QuoteContext";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faUserPlus } from "@fortawesome/free-solid-svg-icons";

type Who = "me" | "other";


function groupPlans(plans: PlanDTO[]) {
  const rec = plans.filter((p) => p.recommended);
  if (rec.length) {
    const me = rec;
    const other = plans.filter((p) => !p.recommended);
    return { me, other };
  }
  const me: PlanDTO[] = [];
  const other: PlanDTO[] = [];
  plans.forEach((p, i) => (i % 2 === 0 ? me.push(p) : other.push(p)));
  return { me, other };
}

function getFirstName(person: any | undefined) {
  const raw = person?.name ?? person?.nombre ?? "";
  if (!raw) return "";
  return String(raw).trim().split(/\s+/)[0];
}

export default function Plans() {
  const nav = useNavigate();
  const { state, dispatch } = useQuote();

  const [plans, setPlans] = useState<PlanDTO[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [who, setWho] = useState<Who | null>(null);

  const firstName = getFirstName(state.lead?.person);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await api.plans(); 
        if (mounted) setPlans(data);
      } catch (e) {
        console.error(e);
        if (mounted) setError("No se pudieron cargar los planes.");
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSelectPlan = (p: PlanDTO) => {
    dispatch({ type: "SET_PLAN", payload: p });
    nav("/resumen");
  };

  if (error) {
    return (
      <section className="plans is-intro" aria-labelledby="plans-title">
        <div className="plans__container">
          <button className="plans__back" onClick={() => nav(-1)}>
            ← Volver
          </button>
          <h2 id="plans-title" className="plans__title">Planes</h2>
          <p role="alert">{error}</p>
        </div>
      </section>
    );
  }

  if (plans === null) {
    return (
      <section className="plans is-intro" aria-labelledby="plans-title">
        <div className="plans__container">
          <h2 id="plans-title" className="plans__title">Cargando planes…</h2>
        </div>
      </section>
    );
  }

  const groups = groupPlans(plans);

  return (
  
    <section className={`plans ${!who ? "is-intro" : ""}`} aria-labelledby="plans-title">
      <div className="plans__container">

        <button className="plans__back" onClick={() => nav(-1)}>← Volver</button>

        <h2 id="plans-title" className="plans__title">
          {firstName && <span className="plans__greet">{firstName} </span>}
          ¿Para quién deseas
          <br /> cotizar?
        </h2>
        <p className="plans__subtitle">
          Selecciona la opción que se ajuste más a tus necesidades.
        </p>

        {/* Paso 1: opciones */}
        <div className="plans__options" role="radiogroup" aria-label="¿Para quién deseas cotizar?">
          <button
            type="button"
            role="radio"
            aria-checked={who === "me"}
            className={`plans-option ${who === "me" ? "is-checked" : ""}`}
            onClick={() => setWho("me")}
          >
            <FontAwesomeIcon icon={faUser} style={{ fontSize: 30 }} />
            <div className="plans-option__title">Para mí</div>
            <div className="plans-option__desc">
              Cotiza tu seguro de salud y agrega familiares si así lo deseas.
            </div>
            <span className="plans-option__dot" />
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={who === "other"}
            className={`plans-option ${who === "other" ? "is-checked" : ""}`}
            onClick={() => setWho("other")}
          >
            <FontAwesomeIcon icon={faUserPlus} style={{ fontSize: 30 }} />
            <div className="plans-option__title">Para alguien más</div>
            <div className="plans-option__desc">
              Realiza una cotización para uno de tus familiares o cualquier persona.
            </div>
            <span className="plans-option__dot" />
          </button>
        </div>

        {/* Paso 2: grilla de planes según elección */}
        {who && (
          <div className="plans__grid">
           {(who === "me" ? groups.me : groups.other).map((p) => {
            const originalPrice = p.price;
            const isOther = who === "other";
            const finalPrice = isOther
              ? Number((originalPrice * 0.95).toFixed(2)) // 5% OFF
              : originalPrice;

            return (
              <PlanCard
                key={p.id}
                id={p.id}
                name={p.name}
                price={finalPrice}
                originalPrice={isOther ? originalPrice : undefined} //  “antes”
                description={p.description}
                recommended={p.recommended}
                onSelect={() =>
                  handleSelectPlan({ ...p, price: finalPrice }) // guarda el precio final
                }
            />
      );
    })}
  </div>
)}
      </div>
    </section>
  );
}
