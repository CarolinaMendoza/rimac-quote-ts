import "./PlanCard.scss";

type Props = {
  id: string;
  name: string;
  price: number;             // precio final a mostrar
  originalPrice?: number;    //  si llega, se muestra como “antes”
  description: string[];
  recommended?: boolean;
  onSelect: () => void;
};

const money = (n: number) =>
  new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

export default function PlanCard({
  name,
  price,
  originalPrice,
  description,
  onSelect,
}: Props) {
  return (
    <article className="plan-card">
      <header className="plan-card__head">
        <h3 className="plan-card__title">{name}</h3>
        <div className="plan-card__icon" aria-hidden />
      </header>

      <div className="plan-card__cost">
        <span className="plan-card__label">COSTO DEL PLAN</span>

        {typeof originalPrice === "number" && (
          <div className="plan-card__before">
            {money(originalPrice)} <span>antes</span>
          </div>
        )}

        <div className="plan-card__price">
          <strong>{money(price)}</strong> <span>al mes</span>
        </div>
      </div>

      <hr className="plan-card__divider" />

      <ul className="plan-card__list">
        {description.map((html, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </ul>

      <button className="plan-card__cta" onClick={onSelect}>
        Seleccionar Plan
      </button>
    </article>
  );
}
