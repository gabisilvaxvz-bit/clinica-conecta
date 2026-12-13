export default function MinhaAgenda2() {
  return <section aria-label="Agenda livre" className="flex min-h-[378px] items-center justify-center rounded-xl border border-borda bg-white px-5 py-10 text-center">
    <div className="flex flex-col items-center">
      <span className="flex size-[68px] items-center justify-center rounded-full bg-[#dceaf4] text-3xl text-bic"><i className="bi bi-calendar2-check" aria-hidden="true"/></span>
      <h2 className="mt-3 text-lg font-extrabold text-bic">Agenda livre</h2>
      <p className="mt-2 text-xs font-medium text-gray5">Não há atendimentos programados para este dia.</p>
    </div>
  </section>;
}
