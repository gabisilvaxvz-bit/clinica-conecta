import logo from "@assets/logo.svg";
import { Link } from "react-router-dom";

const menu = [
  { label: "Início", icon: "bi-house-door", to: "/profissional" },
  { label: "Minha agenda", icon: "bi-calendar-week", to: "/profissional/agenda" },
  { label: "Exames", icon: "bi-file-medical", to: "/profissional/exames" },
  { label: "Resultado de exames", icon: "bi-clipboard2-pulse", to: "/profissional/resultados" },
  { label: "Meus atendimentos", icon: "bi-list-ul", to: "/profissional/atendimentos" },
  { label: "Encaminhamentos", icon: "bi-send", to: "/profissional/encaminhamentos" },
  { label: "Fila online", icon: "bi-people", to: "/profissional/fila-online" },
  { label: "Pacientes", icon: "bi-people", to: "/profissional/pacientes" },
  { label: "Meu perfil", icon: "bi-person", to: "/profissional/perfil" },
  { label: "Configurações", icon: "bi-gear", to: "/profissional/configuracoes" },
];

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
    <aside className="fixed inset-y-0 left-0 hidden w-sidebar flex-col bg-marinho p-4 text-white lg:flex">
      <div className="mb-6"><img src={logo} alt="Clínica Conecta" className="h-8 w-auto object-contain"/></div>
      <p className="mb-2 text-[13px] uppercase text-gray5">Área do profissional</p><p className="mb-3 text-[12px] font-bold tracking-wide text-baby">MENU</p>
      <nav className="flex flex-col gap-1">{menu.map(item => <Link key={item.label} to={item.to} className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] transition hover:bg-bic ${item.to === "/profissional" ? "bg-bic font-semibold text-white" : "text-gray5"}`}><i className={`bi ${item.icon} text-xs`}/>{item.label}</Link>)}</nav>
      <Link to="/" className="mt-6 flex items-center gap-2 px-2 py-2 text-[12px] text-red"><i className="bi bi-box-arrow-right"/>Sair</Link>
    </aside>
    <div className="bg-marinho text-white lg:hidden"><div className="flex h-14 items-center px-4"><img src={logo} alt="Clínica Conecta" className="h-8 w-auto"/></div><nav className="flex gap-1 overflow-x-auto px-3 pb-3">{menu.map(item => <Link key={item.label} to={item.to} className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs ${item.to === "/profissional" ? "bg-bic" : "text-gray5"}`}><i className={`bi ${item.icon}`}/>{item.label}</Link>)}</nav></div>

    <div className="min-h-screen lg:ml-sidebar">
      <header className="flex min-h-[53px] items-center justify-between border-b border-borda bg-white px-4 py-2 sm:px-6">
        <div><span className="text-[12px] text-gray5">Área do profissional</span><h1 className="text-sm font-extrabold leading-tight text-marinho">Visão geral</h1></div>
        <div className="flex items-center gap-3"><button type="button" aria-label="Notificações" className="flex size-9 items-center justify-center rounded-lg bg-iconesTopBar text-safira"><i className="bi bi-bell"/></button><button type="button" className="flex items-center gap-2 rounded-lg bg-iconesTopBar p-1.5 text-left"><span className="flex size-8 items-center justify-center rounded-lg bg-bic text-[12px] font-bold text-white">HM</span><span className="hidden text-[13px] sm:block"><b className="block text-marinho">Dra. Helena Martins</b><span className="text-gray5">Cardiologista</span></span><i className="bi bi-chevron-down text-[13px] text-gray5"/></button></div>
      </header>

      <main className="space-y-5 p-4 sm:p-6 lg:p-7">
        <section><h2 className="text-lg font-extrabold text-marinho">Bom dia, Dra. Helena!</h2><p className="mt-1 text-xs font-medium text-gray2">Confira um resumo da sua rotina para hoje, 18 de junho.</p></section>

        <section aria-label="Resumo do dia" className="grid gap-4 md:grid-cols-3">
          <SummaryCard icon="bi-calendar-event" title="Consultas hoje" value="08" description="5 confirmadas · 3 aguardando"/>
          <SummaryCard icon="bi-clock" title="Próximo atendimento" value="09:00" description="Carlos Henrique · Presencial" highlighted/>
          <SummaryCard icon="bi-clipboard2-pulse" title="Exames para avaliar" value="06" description="2 sinalizados como prioritários"/>
        </section>

        <section className="grid items-start gap-5 md:grid-cols-[minmax(0,1.8fr)_minmax(230px,1fr)]">
          <div className="overflow-hidden rounded-xl border border-borda bg-white">
            <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4"><div><h3 className="text-[13px] font-extrabold text-marinho">Agenda de hoje</h3><p className="text-[12px] text-gray5">Seus próximos atendimentos</p></div><Link to="/profissional/agenda" className="shrink-0 text-[13px] font-bold text-bic">Ver agenda completa <i className="bi bi-arrow-right"/></Link></div>
            <div className="grid grid-cols-[54px_minmax(100px,1fr)_minmax(100px,1fr)_auto] gap-2 bg-[#e9e9e9] px-3 py-2 text-[12px] uppercase text-gray5 sm:px-4"><span>Horário</span><span>Paciente</span><span className="hidden sm:block">Atendimento</span><span>Status</span></div>
            {appointments.map(item => <div key={item.time} className="grid grid-cols-[54px_minmax(100px,1fr)_minmax(100px,1fr)_auto] items-center gap-2 border-t border-borda px-3 py-2 sm:px-4"><span className="text-[12px] font-extrabold text-bic">{item.time}</span><span className="flex min-w-0 items-center gap-1.5"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-bic text-[12px] text-white">{item.initials}</span><b className="truncate text-[12px] text-marinho">{item.name}</b></span><span className="hidden truncate text-[12px] text-gray2 sm:block">{item.type}</span><span className={`whitespace-nowrap rounded-full px-2 py-1 text-[13px] font-bold ${item.status === "Confirmado" ? "bg-icone text-bic" : item.status === "Aguardando" ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"}`}>{item.status}</span></div>)}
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
