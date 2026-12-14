'use client';
import { useEffect } from 'react';

export default function Pagina() {
  useEffect(() => {
    import('@/lib/cliente/app').then((m) => m.iniciar());
  }, []);
  return (
    <>
      <div id="app"><div className="load">Carregando o FinanceQuest…</div></div>
      <div id="layer"></div>
      <div id="cons-l"></div>
      <div id="toast" role="status" aria-live="polite"></div>
    </>
  );
}
