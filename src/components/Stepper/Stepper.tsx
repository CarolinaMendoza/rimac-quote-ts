import "./Stepper.scss";

type StepperProps = {
  /** 1 = Planes y coberturas, 2 = Resumen */
  step: 1 | 2;
};

export default function Stepper({ step }: StepperProps) {
  return (
    <div className="stepper" role="navigation" aria-label="Progreso del flujo">
      <div className="stepper__wrap">
        <div className="stepper__item">
          <span className={`stepper__badge ${step >= 1 ? "is-active" : ""}`} aria-hidden>
            1
          </span>
          <span className={`stepper__label ${step === 1 ? "is-current" : ""}`}>
            Planes y coberturas
          </span>
        </div>

        <span className="stepper__dots" aria-hidden>····</span>

        <div className="stepper__item">
          <span className={`stepper__badge ${step >= 2 ? "is-active" : ""}`} aria-hidden>
            2
          </span>
          <span className={`stepper__label ${step === 2 ? "is-current" : ""}`}>
            Resumen
          </span>
        </div>
      </div>
    </div>
  );
}
