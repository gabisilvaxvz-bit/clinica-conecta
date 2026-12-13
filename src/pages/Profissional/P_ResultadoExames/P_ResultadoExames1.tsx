import { useMemo, useState } from "react";
import ProfessionalSidebar from "@components/ProfessionalSidebar";
import ProfessionalTopbar from "@components/ProfessionalTopbar";

type ExamResult = { id: number; date: string; initials: string; patient: string; exam: string; status: "Disponível" | "Em análise" };

const results: ExamResult[] = [
  { id: 1, date: "16/06/2025", initials: "MO", patient: "Marina Oliveira", exam: "Teste ergométrico", status: "Disponível" },
  { id: 2, date: "18/06/2025", initials: "RN", patient: "Roberto Nunes", exam: "MAPA 24 horas", status: "Em análise" },
  { id: 3, date: "19/06/2025", initials: "CH", patient: "Carlos Henrique", exam: "Ecocardiograma transtorácico", status: "Disponível" },
  { id: 4, date: "20/06/2025", initials: "BA", patient: "Beatriz Almeida", exam: "Holter 24 horas", status: "Em análise" },
  { id: 5, date: "21/06/2025", initials: "LG", patient: "Lucas Galdino", exam: "Ecocardiograma transtorácico", status: "Disponível" },
];

export default function P_ResultadoExames1() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ExamResult | null>(null);
  const visibleResults = useMemo(() => results.filter(result => `${result.patient} ${result.exam} ${result.date} ${result.status}`.toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR"))), [query]);

  const exportCsv = () => {
    const rows = [["Data", "Paciente", "Exame", "Status"], ...visibleResults.map(result => [result.date, result.patient, result.exam, result.status])];
    const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(";")).join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "resultados-de-exames.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return <div className="min-h-screen bg-fundo font-sans text-marinho">
    <ProfessionalSidebar />
    <div className="min-h-screen lg:ml-sidebar">
      <ProfessionalTopbar title="Resultados de exames" />
      <main className="p-4 sm:p-6 lg:p-7">
        <p className="mb-8 text-xs text-gray5 font-semibold">Consulte laudos e resultados autorizados para visualização.</p>
        <section className="overflow-hidden rounded-xl border border-borda bg-white">
          <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-7 sm:py-4">
            <label className="relative block w-full flex-1 sm:max-w-[470px]"><span className="sr-only">Buscar por pacientes</span><i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray5" aria-hidden="true"/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar por pacientes...." className="w-full rounded-lg border border-borda bg-white py-2.5 pl-11 pr-3 text-xs text-marinho outline-none placeholder:text-gray5 focus:border-bic focus:ring-2 focus:ring-bic/10"/></label>
            <button type="button" onClick={exportCsv} className="flex items-center gap-2 rounded-lg border border-borda px-5 py-2.5 text-xs text-gray5 transition hover:border-bic hover:text-bic"><i className="bi bi-download" aria-hidden="true"/>Exportar</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="bg-[#e9e9e9] text-[12px] uppercase text-gray2"><tr><th className="px-7 py-3 text-center font-medium">Data</th><th className="px-5 py-3 text-center font-medium">Paciente</th><th className="px-5 py-3 text-center font-medium">Exames</th><th className="px-5 py-3 text-center font-medium">Status</th><th className="px-7 py-3 text-right font-medium">Ações</th></tr></thead>
              <tbody>{visibleResults.map(result => <tr key={result.id} className="border-b border-borda text-xs last:border-b-0">
                <td className="whitespace-nowrap px-7 py-3.5 text-center text-[12px] font-bold text-gray5">{result.date}</td>
                <td className="px-5 py-2"><div className="flex items-center translate-x-8 justify-start gap-2"><span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white ${result.id === 3 ? "bg-[#7ca5ff]" : result.id === 4 || result.id === 5 ? "bg-[#0639a6]" : "bg-[#4778db]"}`}>{result.initials}</span><span className="whitespace-nowrap text-[12px] font-bold text-marinho">{result.patient}</span></div></td>
                <td className="px-5 py-3 text-center text-[12px] text-gray5">{result.exam}</td>
                <td className="px-5 py-3"><span className={`mx-auto inline-flex w-[125px] translate-x-8 items-center justify-center gap-2 rounded-full bg-[#e2f7fc] px-3 py-1.5 text-[10px] font-bold ${result.status === "Disponível" ? "text-green-600" : "text-[#d56843]"}`}><i className={`bi bi-circle-fill text-[8px] ${result.status === "Disponível" ? "text-green-400" : "text-[#d56843]"}`} aria-hidden="true"/>{result.status}</span></td>
                <td className="px-7 py-3 text-right"><button type="button" onClick={() => setSelected(result)} className="whitespace-nowrap text-[12px] font-semibold text-bic hover:underline">Visualizar laudo <i className="bi bi-arrow-right ml-1" aria-hidden="true"/></button></td>
              </tr>)}{visibleResults.length === 0 && <tr><td colSpan={5} className="px-6 py-12 text-center text-xs text-gray5">Nenhum resultado encontrado para essa busca.</td></tr>}</tbody>
            </table>
          </div>
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-borda px-4 py-3 text-[10px] text-gray5 font-bold"><span>Exibindo {visibleResults.length} de {results.length} registros</span><div className="ml-auto flex items-center gap-3 font-semibold"><button type="button" disabled className="text-gray5/70">Anterior</button><span className="flex size-7 items-center justify-center rounded bg-bic text-xs font-bold text-white">1</span><button type="button" disabled className="text-gray5/70">Próxima</button></div></footer>
        </section>
      </main>
    </div>
    {selected && <div role="presentation" onClick={() => setSelected(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-marinho/50 p-4"><section role="dialog" aria-modal="true" aria-labelledby="professional-result-title" onClick={event => event.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"><div className="flex items-center justify-between"><h2 id="professional-result-title" className="text-lg font-extrabold text-marinho">Laudo do exame</h2><button type="button" aria-label="Fechar" onClick={() => setSelected(null)} className="text-gray5"><i className="bi bi-x-lg"/></button></div><p className="mt-4 text-sm font-bold text-bic">{selected.exam}</p><p className="mt-2 text-xs leading-6 text-gray5">Paciente: {selected.patient}<br/>Data: {selected.date}<br/>Status: {selected.status}</p>{selected.status === "Em análise" && <p className="mt-3 rounded-lg bg-iconesTopBar p-3 text-xs text-gray5">O laudo ainda está em análise e ficará disponível após a revisão.</p>}</section></div>}
  </div>;
}
