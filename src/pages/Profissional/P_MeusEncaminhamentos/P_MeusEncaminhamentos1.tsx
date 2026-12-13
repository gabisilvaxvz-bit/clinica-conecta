import { useState } from "react";
import ProfessionalSidebar from "@components/ProfessionalSidebar";
import ProfessionalTopbar from "@components/ProfessionalTopbar";

type Referral = { id: number; initials: string; patient: string; requested: string; specialty: string; destination: string; reason: string; status: "Aguardando" | "Encaminhado" | "Concluído" };

const referrals: Referral[] = [
  { id: 1, initials: "MO", patient: "Marina Oliveira", requested: "18/06/2025", specialty: "Endocrinologia", destination: "Dra. Sofia Lima · Clínica Integrada", reason: "Avaliação de alterações persistentes nos níveis de glicemia e acompanhamento metabólico.", status: "Aguardando" },
  { id: 2, initials: "RN", patient: "Roberto Nunes", requested: "19/07/2025", specialty: "Cirurgia vascular", destination: "Dr. André Reis · Centro Vascular Conecta", reason: "Avaliação de alterações persistentes nos níveis de glicemia e acompanhamento metabólico.", status: "Encaminhado" },
  { id: 3, initials: "BA", patient: "Beatriz Almeida", requested: "08/08/2025", specialty: "Nutrição", destination: "Camila Souza · Núcleo de Nutrição Clínica", reason: "Avaliação de alterações persistentes nos níveis de glicemia e acompanhamento metabólico.", status: "Concluído" },
  { id: 4, initials: "LM", patient: "Lúcia Martins", requested: "12/06/2025", specialty: "Pneumologia", destination: "Dr. Pedro Alves · Unidade Respiratória", reason: "Avaliação de alterações persistentes nos níveis de glicemia e acompanhamento metabólico.", status: "Concluído" },
];

const statusClass: Record<Referral["status"], string> = {
  Aguardando: "bg-[#ffe5eb] text-gray5",
  Encaminhado: "bg-[#dce8ff] text-gray5",
  Concluído: "bg-[#dce8ff] text-gray5",
};

export default function P_MeusEncaminhamentos1() {
  const [selected, setSelected] = useState<Referral | null>(null);
  const counts = {
    encaminhado: referrals.filter(item => item.status === "Encaminhado").length,
    aguardando: referrals.filter(item => item.status === "Aguardando").length,
    concluidos: referrals.filter(item => item.status === "Concluído").length,
  };

  return <div className="min-h-screen bg-fundo font-sans text-marinho">
    <ProfessionalSidebar />
    <div className="min-h-screen lg:ml-sidebar">
      <ProfessionalTopbar title="Encaminhamentos" />
      <main className="space-y-5 p-4 sm:p-6 lg:p-7">
        <p className="text-xs text-gray5 font-semibold">Acompanhe cada etapa do cuidado compartilhado com outros profissionais.</p>

        <section aria-label="Resumo dos encaminhamentos" className="grid gap-4 md:grid-cols-3">
          <Summary icon="bi-clock" value={counts.encaminhado} label="Encaminhado"/>
          <Summary icon="bi-arrow-right" value={counts.aguardando} label="Aguardando aceite"/>
          <Summary icon="bi-check-lg" value={counts.concluidos} label="Concluídos"/>
        </section>

        <section className="overflow-hidden rounded-xl border border-borda border-baby bg-white ">
          <header className="border-b border-borda border-baby px-4 py-3"><h2 className="text-sm font-extrabold text-marinho">Painel de acompanhamento</h2><p className="mt-1 text-xs text-gray5">Fluxo dos encaminhamentos solicitados</p></header>
          <div className="space-y-4 p-4 sm:px-5 sm:py-3">
            {referrals.map(referral => <article key={referral.id} className="overflow-hidden rounded-xl border border-[#cbdced]">
              <div className="grid gap-3 px-3 py-3 sm:grid-cols-[minmax(210px,1.1fr)_minmax(190px,1fr)_minmax(180px,1fr)_auto] sm:items-center sm:px-4">
                <div className="flex items-center gap-2"><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#4d78dc] text-sm text-[#183d83]">{referral.initials}</span><div className="min-w-0"><p className="text-[10px] uppercase text-gray5">Paciente encaminhado</p><p className="truncate text-xs font-semibold text-bic">{referral.patient}</p><p className="mt-0.5 text-[10px] text-gray5">Solicitado em {referral.requested}</p></div></div>
                <div className="sm:text-center"><p className="text-[10px] uppercase text-gray5">Especialidade de destino</p><p className="text-xs font-bold text-bic">{referral.specialty}</p><p className="text-[10px] text-gray5">{referral.destination}</p></div>
                <div className="sm:text-left"><p className="text-[10px] uppercase text-gray5">Médico responsável</p><p className="text-xs font-bold text-bic">Dra. Helena Martins</p><p className="text-[10px] text-gray5">Cardiologia · CRM 123456</p></div>
                <span className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] sm:min-w-[80px] ${statusClass[referral.status]}`}><i className="bi bi-circle-fill text-[7px]"/>{referral.status}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-borda px-3 py-2.5 sm:px-4"><div><p className="text-[10px] uppercase text-gray5 mt-3">Motivo do encaminhamento</p><p className="mt-1 text-[10px] text-gray5">{referral.reason}</p></div><button type="button" onClick={() => setSelected(referral)} className="shrink-0 rounded-lg bg-[#dce8f3] px-2.5 py-1.5 text-[11px] font-semibold text-bic hover:bg-icone">Ver detalhes <i className="bi bi-arrow-right ml-1" aria-hidden="true"/></button></div>
            </article>)}
          </div>
        </section>
      </main>
    </div>
    {selected && <div role="presentation" onClick={() => setSelected(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-marinho/50 p-4"><section role="dialog" aria-modal="true" aria-labelledby="referral-detail-title" onClick={event => event.stopPropagation()} className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl"><div className="flex items-center justify-between"><h2 id="referral-detail-title" className="text-lg font-extrabold text-marinho">Detalhes do encaminhamento</h2><button type="button" aria-label="Fechar" onClick={() => setSelected(null)} className="text-gray5"><i className="bi bi-x-lg"/></button></div><p className="mt-4 text-sm font-bold text-bic">{selected.patient} · {selected.specialty}</p><p className="mt-2 text-xs leading-6 text-gray5">Destino: {selected.destination}<br/>Solicitado em: {selected.requested}<br/>Status: {selected.status}<br/>Responsável: Dra. Helena Martins · Cardiologia · CRM 123456</p><p className="mt-3 rounded-lg bg-iconesTopBar p-3 text-xs leading-relaxed text-gray5">{selected.reason}</p></section></div>}
  </div>;
}

function Summary({ icon, value, label }: { icon: string; value: number; label: string }) {
  return <article className="flex items-center gap-3 rounded-lg border border-borda bg-white px-3 py-2.5"><span className="flex size-7 items-center justify-center rounded-lg bg-iconesTopBar text-bic"><i className={`bi ${icon} text-xs`}/></span><div><p className="text-sm font-extrabold leading-tight text-marinho">{String(value).padStart(2, "0")}</p><p className="text-[11px] text-gray5">{label}</p></div></article>;
}
