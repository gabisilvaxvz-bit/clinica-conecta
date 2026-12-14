import { Link } from "react-router-dom";
import ProfessionalSidebar from "@components/ProfessionalSidebar";
import ProfessionalTopbar from "@components/ProfessionalTopbar";

const appointments = [
  { time: "08:00", name: "Marina Oliveira", initials: "MO", type: "Consulta de retorno", status: "Confirmado" },
  { time: "09:00", name: "Roberto Nunes", initials: "RN", type: "Retorno pós-exame", status: "Em atendimento" },
  { time: "10:00", name: "Carlos Henrique", initials: "CH", type: "Avaliação cardiológica", status: "Confirmado" },
  { time: "13:30", name: "Beatriz Almeida", initials: "BA", type: "Primeira consulta", status: "Aguardando" },
];

const queue = [
  { name: "João Pedro", detail: "Avaliação", time: "15 min", initials: "JP" },
  { name: "Ana Souza", detail: "Avaliação", time: "10 min", initials: "AN" },
  { name: "Luiz Carlos", detail: "Primeira consulta", time: "5 min", initials: "LC" },
  { name: "Marcos Freire", detail: "Retorno", time: "3 min", initials: "MF" },
];

export default function ProfissionalHome() {
  return <div className="min-h-screen bg-fundo font-sans text-marinho">
    <ProfessionalSidebar />

    <div className="min-h-screen lg:ml-sidebar">
      <ProfessionalTopbar title="Visão geral" />

      <main className="space-y-5 p-4 sm:p-6 lg:p-7">
        <section><h2 className="text-lg font-extrabold text-marinho">Bom dia, Dra. Helena!</h2><p className="mt-1 text-xs font-medium text-gray2">Confira um resumo da sua rotina para hoje, 18 de junho.</p></section>

        <section aria-label="Resumo do dia" className="grid gap-12 md:grid-cols-3">
          <SummaryCard icon="bi-calendar-event" title="Consultas hoje" value="08" description="5 confirmadas · 3 aguardando"/>
          <SummaryCard icon="bi-clock" title="Próximo atendimento" value="09:00" description="Carlos Henrique · Presencial" highlighted/>
          <SummaryCard icon="bi-clipboard2-pulse" title="Exames para avaliar" value="06" description="2 sinalizados como prioritários"/>
        </section>

        <section className="grid items-start gap-5 md:grid-cols-[minmax(0,1.8fr)_minmax(230px,1fr)]">
          <div className="overflow-hidden rounded-xl border border-borda bg-white">
            <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4"><div><h3 className="text-[13px] font-extrabold text-marinho">Agenda de hoje</h3><p className="text-[12px] text-gray5 mt-1">Seus próximos atendimentos</p></div><Link to="/profissional/agenda" className="shrink-0 text-[13px] font-bold text-bic">Ver agenda completa <i className="bi bi-arrow-right"/></Link></div>
            <div className="overflow-x-auto">
              <div className="min-w-[560px]">
                <div className="grid grid-cols-[0.8fr_1.5fr_1.4fr_1fr] gap-2 bg-[#e9e9e9] px-3 py-2 text-center text-[12px] uppercase text-gray5 sm:px-4"><span>Horário</span><span>Paciente</span><span className="hidden sm:block">Atendimento</span><span>Status</span></div>
                {appointments.map(item => <div key={item.time} className="grid grid-cols-[0.8fr_1.5fr_1.4fr_1fr] items-center gap-2 border-t border-borda px-3 py-2 sm:px-4"><span className="text-center text-[12px] font-extrabold text-bic">{item.time}</span><span className="flex min-w-0 items-center justify-center gap-1.5"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-bic text-[12px] text-white">{item.initials}</span><b className="truncate text-[12px] text-marinho">{item.name}</b></span><span className="hidden truncate text-center text-[12px] text-gray2 sm:block">{item.type}</span><span className={`justify-self-center whitespace-nowrap rounded-full px-2 py-1 text-[13px] font-bold ${item.status === "Confirmado" ? "bg-icone text-bic" : item.status === "Aguardando" ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"}`}>{item.status}</span></div>)}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-borda bg-white">
            <div className="flex items-center justify-between border-b border-borda px-3 py-3 sm:px-4"><div><h3 className="text-[13px] font-extrabold text-marinho">Fila online</h3><p className="text-[13px] text-gray5">Pacientes aguardando</p></div><span className="rounded-full bg-[#e4f8fb] px-3 py-1 text-[13px] font-bold text-green-700"><i className="bi bi-circle-fill mr-1 text-[6px] text-green-500"/>AO VIVO</span></div>
            {queue.map((item, index) => <div key={item.name} className="flex items-center gap-2 border-b border-borda px-3 py-2 sm:px-4"><span className="w-4 text-[12px] text-gray5">{index + 1}</span><span className="flex size-6 items-center justify-center rounded-full bg-bic text-[12px] text-white">{item.initials}</span><span className="min-w-0 flex-1"><b className="block truncate text-[12px] text-marinho">{item.name}</b><span className="block text-[12px] text-gray5">{item.detail}</span></span><span className="whitespace-nowrap text-[12px] text-gray5"><i className="bi bi-clock mr-1"/>{item.time}</span></div>)}
            <div className="p-2.5"><Link to="/profissional/fila-online" className="block rounded-lg border border-bic py-1.5 text-center text-[13px] font-semibold text-bic hover:bg-iconesTopBar">Acessar fila online</Link></div>
          </div>
        </section>
      </main>
    </div>
  </div>;
}

function SummaryCard({ icon, title, value, description, highlighted = false }: { icon: string; title: string; value: string; description: string; highlighted?: boolean }) {
  return <article className={`rounded-xl border p-3 sm:p-4 ${highlighted ? "border-bic bg-bic text-white" : "border-borda bg-white text-marinho"}`}><div className="flex items-center gap-2"><span className={`flex size-7 items-center justify-center rounded-md ${highlighted ? "bg-white/15 text-white" : "bg-icone text-bic"}`}><i className={`bi ${icon} text-xs`}/></span><h3 className={`text-[12px] font-semibold ${highlighted ? "text-white" : "text-gray2"}`}>{title}</h3></div><p className="mt-3 text-2xl font-extrabold leading-none">{value}</p><p className={`mt-3 text-[13px] ${highlighted ? "text-white/80" : "text-gray5"}`}>{description}</p></article>;
}
