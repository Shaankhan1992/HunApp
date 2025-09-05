import React, { createContext, useContext, useState } from 'react';
const Ctx = createContext({ businessMode:false, toggle: () => {} });
export function useBusiness(){ return useContext(Ctx); }
export default function BusinessToggleProvider({ children }){
  const [businessMode, setBusinessMode] = useState(false);
  const toggle = () => setBusinessMode(v => !v);
  return <Ctx.Provider value={{ businessMode, toggle }}>{children}</Ctx.Provider>;
}
