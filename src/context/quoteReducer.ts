
export type QuoteState = {
  lead?: { tipoDoc:string; documento:string; celular:string; aceptaPriv:boolean; aceptaCom?:boolean; person?: { name:string } };
  plan?: { id:string; name:string; price:number };
};

type Action =
  | { type:'SET_LEAD'; payload: QuoteState['lead'] }
  | { type:'SET_PLAN'; payload: QuoteState['plan'] }
  | { type:'RESET' };

export function quoteReducer(state: QuoteState, action: Action): QuoteState {
  switch(action.type){
    case 'SET_LEAD': return { ...state, lead: action.payload };
    case 'SET_PLAN': return { ...state, plan: action.payload };
    case 'RESET': return {};
    default: return state;
  }
}
