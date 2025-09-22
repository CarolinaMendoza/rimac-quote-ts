
import axios from "axios";


type ApiPlanRaw = {
  id?: string | number;
  name?: string;
  price?: number | string;
  description?: string[];
  age?: number | string;
  recommended?: boolean;
};

/** Lo que tu app consumirá en el frontend */
export type PlanDTO = {
  id: string;
  name: string;
  price: number;         
  description: string[]; 
  age: number;
  recommended?: boolean;
};

export const api = {
  user: () =>
    axios
      .get("https://rimac-front-end-challenge.netlify.app/api/user.json")
      .then((r) => r.data),

  /** Devuelve SIEMPRE un array de PlanDTO normalizado */
  plans: async (): Promise<PlanDTO[]> => {
    const { data } = await axios.get(
      "https://rimac-front-end-challenge.netlify.app/api/plans.json"
    );

    // La API real viene como { list: [...] }
    const list: ApiPlanRaw[] = Array.isArray(data) ? data : (data?.list ?? []);

    return list.map((p, idx): PlanDTO => ({
      id: String(p.id ?? idx),
      name: String(p.name ?? `Plan ${idx + 1}`),
      price: Number(p.price ?? 0),
      description: Array.isArray(p.description) ? p.description.map(String) : [],
      age: Number(p.age ?? 0),
      recommended: Boolean(p.recommended ?? false),
    }));
  },

  quote: (planId: string) =>
    axios.post("/api/quote", { planId }).then((r) => r.data),
};
