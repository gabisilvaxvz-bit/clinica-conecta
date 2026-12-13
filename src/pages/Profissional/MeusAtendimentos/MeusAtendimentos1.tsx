import { useMemo, useState } from "react";
import ProfessionalSidebar from "@components/ProfessionalSidebar";
import ProfessionalTopbar from "@components/ProfessionalTopbar";

type Encounter = { id: number; date: string; initials: string; patient: string; exam: string; status: "Em atendimento" | "Concluído" };

const encounters: Encounter[] = [
  { id: 1, date: "16/06/2025", initials: "MO", patient: "Marina Oliveira", exam: "Teste ergométrico", status: "Em atendimento" },
  { id: 2, date: "18/06/2025", initials: "RN", patient: "Roberto Nunes", exam: "MAPA 24 horas", status: "Concluído" },
  { id: 3, date: "19/06/2025", initials: "CH", patient: "Carlos Henrique", exam: "Ecocardiograma transtorácico", status: "Concluído" },
  { id: 4, date: "20/06/2025", initials: "BA", patient: "Beatriz Almeida", exam: "Holter 24 horas", status: "Concluído" },
  { id: 5, date: "21/06/2025", initials: "LG", patient: "Lucas Galdino", exam: "Ecocardiograma transtorácico", status: "Concluído" },
];

export default function MeusAtendimentos1() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Encounter | null>(null);
  const visibleEncounters = useMemo(() => encounters.filter(item => `${item.patient} ${item.exam} ${item.date} ${item.status}`.toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR"))), [query]);

  const exportCsv = () => {
    const rows = [["Data", "Paciente", "Atendimento", "Status"], ...visibleEncounters.map(item => [item.date, item.patient, item.exam, item.status])];
    const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(";")).join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "meus-atendimentos.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return <div className="min-h-screen bg-fundo font-sans text-marinho">
    <ProfessionalSidebar />
    <div className="min-h-screen lg:ml-sidebar">
      <ProfessionalTopbar title="Meus atendimentos" />
      <main className="p-4 sm:p-6 lg:p-7">
        <p className="mb-8 text-xs text-gray5 font-semibold">Consulte o histórico e registre informações dos seus atendimentos.</p>
        <section className="overflow-hidden rounded-xl border border-borda bg-white">
          <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-7 sm:py-4">
            <label className="relative block w-full flex-1 sm:max-w-[465px]"><span className="sr-only">Buscar por pacientes</span><i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray5" aria-hidden="true"/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar por pacientes...." className="w-full rounded-lg border border-borda bg-white py-2.5 pl-11 pr-3 text-xs text-marinho outline-none placeholder:text-gray5 focus:border-bic focus:ring-2 focus:ring-bic/10"/></label>
            <button type="button" onClick={exportCsv} className="flex items-center gap-2 rounded-lg border border-borda px-5 py-2.5 text-xs text-gray5 transition hover:border-bic hover:text-bic"><i className="bi bi-download" aria-hidden="true"/>Exportar</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="bg-[#e9e9e9] text-[12px] uppercase text-gray2"><tr><th className="px-7 py-3 text-center font-medium">Data</th><th className="px-5 py-3 text-center font-medium">Paciente</th><th className="px-5 py-3 text-center font-medium">Exames</th><th className="px-5 py-3 text-center font-medium">Status</th><th className="px-7 py-3 text-right font-medium">Ações</th></tr></thead>
              <tbody>{visibleEncounters.map(item => <tr key={item.id} className="border-b border-borda text-xs last:border-b-0">
                <td className="whitespace-nowrap px-7 py-3.5 text-center text-[12px] font-bold text-gray5">{item.date}</td>
                <td className="px-5 py-2"><div className={`flex items-center justify-center gap-2 ${item.patient === "Lucas Galdino" ? "-translate-x-1" : ""}`}><span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white ${item.id === 3 ? "bg-[#7ca5ff]" : item.id === 4 || item.id === 5 ? "bg-[#0639a6]" : "bg-[#4778db]"}`}>{item.initials}</span><span className="whitespace-nowrap text-[12px] font-bold text-marinho">{item.patient}</span></div></td>
                <td className="px-5 py-3 text-center text-[12px] text-gray5">{item.exam}</td>
                <td className="px-5 py-3"><span className={`mx-auto translate-x-12 inline-flex min-w-[110px] items-center justify-center gap-2 rounded-full bg-[#e2f7fc] px-3 py-1.5 text-[10px] font-bold ${item.status === "Em atendimento" ? "text-green-500" : "text-bic"}`}><i className={`bi bi-circle-fill text-[8px] ${item.status === "Em atendimento" ? "text-green-400" : "text-bic"}`} aria-hidden="true"/>{item.status}</span></td>
                <td className="px-7 py-3 text-right"><button type="button" onClick={() => setSelected(item)} className="whitespace-nowrap text-[12px] font-semibold text-bic hover:underline">Ver detalhes <i className="bi bi-arrow-right ml-1" aria-hidden="true"/></button></td>
              </tr>)}{visibleEncounters.length === 0 && <tr><td colSpan={5} className="px-6 py-12 text-center text-xs text-gray5">Nenhum atendimento encontrado para essa busca.</td></tr>}</tbody>
            </table>
          </div>
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-borda px-4 py-3 text-[10px] text-gray5 font-bold"><span>Exibindo {visibleEncounters.length} de {encounters.length} registros</span><div className="ml-auto flex items-center gap-3 font-semibold"><button type="button" disabled className="text-gray5/70">Anterior</button><span className="flex size-7 items-center justify-center rounded bg-bic text-xs font-bold text-white">1</span><button type="button" disabled className="text-gray5/70">Próxima</button></div></footer>
        </section>
      </main>
    </div>
    {selected && <div role="presentation" onClick={() => setSelected(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-marinho/50 p-4"><section role="dialog" aria-modal="true" aria-labelledby="encounter-detail-title" onClick={event => event.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"><div className="flex items-center justify-between"><h2 id="encounter-detail-title" className="text-lg font-extrabold text-marinho">Detalhes do atendimento</h2><button type="button" aria-label="Fechar" onClick={() => setSelected(null)} className="text-gray5"><i className="bi bi-x-lg"/></button></div><p className="mt-4 text-sm font-bold text-bic">{selected.exam}</p><p className="mt-2 text-xs leading-6 text-gray5">Paciente: {selected.patient}<br/>Data: {selected.date}<br/>Status: {selected.status}</p></section></div>}
  </div>;
}
