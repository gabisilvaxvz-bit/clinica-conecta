import { useState } from "react";
import ProfessionalSidebar from "@components/ProfessionalSidebar";
import ProfessionalTopbar from "@components/ProfessionalTopbar";

type Patient = { id: number; initials: string; name: string; arrival: string; wait: number };

const initialPatients: Patient[] = [
  { id: 1, initials: "AS", name: "Ana Souza", arrival: "09:46", wait: 14 },
  { id: 2, initials: "PL", name: "Pedro Lucas", arrival: "07:46", wait: 12 },
  { id: 3, initials: "FS", name: "Fabiele Souza", arrival: "08:46", wait: 10 },
  { id: 4, initials: "AT", name: "Ana Thalya", arrival: "10:46", wait: 5 },
];

export default function P_FilaOnline1() {
  const [patients, setPatients] = useState(initialPatients);
  const [calledIds, setCalledIds] = useState<number[]>([]);

  const callPatient = (patient: Patient) => {
    setPatients(current => current.filter(item => item.id !== patient.id));
    setCalledIds(current => [...current, patient.id]);
  };

  return <div className="min-h-screen bg-fundo font-sans text-marinho">
    <ProfessionalSidebar />
    <div className="min-h-screen lg:ml-sidebar">
      <ProfessionalTopbar title="Fila online" />
      <main className="space-y-6 p-4 sm:p-6 lg:p-7">
        <p className="text-xs text-gray5">Monitore pacientes aguardando e organize a ordem dos atendimentos.</p>

        <section aria-label="Indicadores da fila" className="grid gap-4 md:grid-cols-3">
          <QueueMetric icon="bi-people" title="Aguardando agora" value={String(patients.length).padStart(2, "0")} description="Fila atualizada em tempo real"/>
          <QueueMetric icon="bi-clock" title="Tempo médio" value="12 MIN" description="Dentro da meta de atendimento"/>
          <QueueMetric icon="bi-percent" title="Taxa de atendimento" value="30%" description="Porcentagem de atendimentos"/>
        </section>

        <section className="overflow-hidden rounded-xl border border-borda bg-white">
          <header className="border-b border-borda px-4 py-4"><h2 className="text-base font-extrabold text-marinho">Pacientes na fila</h2><p className="mt-0.5 text-xs text-gray5">Ordem por horário de entrada</p></header>
          {patients.length ? patients.map((patient, index) => <article key={patient.id} className="flex flex-wrap items-center gap-3 border-b border-borda px-4 py-3 last:border-b-0 sm:gap-4 sm:px-5">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-[#dceaf4] text-[10px] text-marinho">{index + 1}</span>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-bic text-xs text-marinho">{patient.initials}</span>
            <div className="min-w-[130px] flex-1"><p className="text-xs font-semibold text-bic">{patient.name}</p><p className="mt-0.5 text-[10px] text-gray5">Retorno · Entrou às {patient.arrival}</p></div>
            <div className="ml-auto min-w-[80px] text-right"><p className="text-[10px] text-gray5">Tempo de espera</p><p className="text-xs font-extrabold text-marinho">{patient.wait} min</p></div>
            <button type="button" onClick={() => callPatient(patient)} className="w-full rounded-lg bg-bic px-4 py-2 text-xs font-semibold text-white transition hover:bg-safira sm:ml-4 sm:w-auto">Chamar paciente</button>
          </article>) : <div className="px-5 py-12 text-center"><span className="mx-auto flex size-12 items-center justify-center rounded-full bg-iconesTopBar text-xl text-bic"><i className="bi bi-check2-circle"/></span><p className="mt-3 text-sm font-bold text-marinho">Fila vazia</p><p className="mt-1 text-xs text-gray5">Não há pacientes aguardando no momento.</p>{calledIds.length > 0 && <p className="mt-2 text-[10px] text-gray5">{calledIds.length} paciente(s) chamado(s) nesta sessão.</p>}</div>}
        </section>
      </main>
    </div>
  </div>;
}

function QueueMetric({ icon, title, value, description }: { icon: string; title: string; value: string; description: string }) {
  return <article className="rounded-xl border border-borda bg-white p-4 sm:p-5"><div className="flex items-center gap-2"><span className="flex size-8 items-center justify-center rounded-lg bg-[#dceaff] text-bic"><i className={`bi ${icon} text-sm`}/></span><h3 className="text-sm font-semibold text-gray2">{title}</h3></div><p className="mt-4 text-2xl font-extrabold text-marinho">{value}</p><p className="mt-3 text-xs text-gray5">{description}</p></article>;
}
