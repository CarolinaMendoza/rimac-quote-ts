
import { createContext, useContext, useReducer } from 'react';
import { quoteReducer, type QuoteState } from './quoteReducer';

const QuoteCtx = createContext<{ state: QuoteState; dispatch: React.Dispatch<any> }>(null!);
export const QuoteProvider = ({ children }:{ children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(quoteReducer, {});
  return <QuoteCtx.Provider value={{ state, dispatch }}>{children}</QuoteCtx.Provider>;
};
export const useQuote = () => useContext(QuoteCtx);
