import "./LeadForm.scss";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, LeadFormData } from "./validators";
import { useNavigate } from "react-router-dom";
import { useQuote } from "../../context/QuoteContext";
import { api } from "../../services/api";

export default function LeadForm() {
  const nav = useNavigate();
  const { dispatch } = useQuote();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: { tipoDoc: "DNI" },
  });

  const onSubmit = async (data: LeadFormData) => {
    const user = await api.user(); // endpoint 
    dispatch({ type: "SET_LEAD", payload: { ...data, person: user } });
    nav("/planes");
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="lead-form__combo">
        <select
          id="tipoDoc"
          aria-label="Tipo de documento"
          className="lead-form__select"
          {...register("tipoDoc")}
        >
          <option value="DNI">DNI</option>
          <option value="CE">CE</option>
        </select>

        <input
          id="documento"
          className="lead-form__input lead-form__input--doc"
          placeholder="Nro. de documento"
          inputMode="numeric"
          autoComplete="off"
          {...register("documento")}
          aria-invalid={!!errors.documento || undefined}
        />
      </div>
      {errors.documento && (
        <p className="lead-form__error">{errors.documento.message}</p>
      )}

      <input
        id="celular"
        className="lead-form__input lead-form__input--full"
        placeholder="Celular"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        {...register("celular")}
        aria-invalid={!!errors.celular || undefined}
      />
      {errors.celular && (
        <p className="lead-form__error">{errors.celular.message}</p>
      )}

      <label className="lead-form__check">
        <input type="checkbox" {...register("aceptaPriv")} />
        <span>Acepto la Política de Privacidad</span>
      </label>
      {errors.aceptaPriv && (
        <p className="lead-form__error">{errors.aceptaPriv.message}</p>
      )}

      <label className="lead-form__check">
        <input type="checkbox" {...register("aceptaCom")} />
        <span>Acepto la Política de Comunicaciones Comerciales</span>
      </label>
      {errors.aceptaCom && (
        <p className="lead-form__error">{errors.aceptaCom.message}</p>
      )}

      <a className="lead-form__terms" href="#" rel="nofollow">
        Aplican Términos y Condiciones.
      </a>

      <button disabled={isSubmitting} className="lead-form__submit">
        Cotiza aquí
      </button>
    </form>
  );
}
