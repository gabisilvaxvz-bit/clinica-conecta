import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout";

type Appointment = { id: number; date: string; time: string; kind: "Consulta presencial" | "Exame presencial"; title: string; professional: string; location: string; status: "Confirmado" | "Cancelado" };

const initialAppointments: Appointment[] = [
  { id: 1, date: "2026-10-19", time: "09h30", kind: "Consulta presencial", title: "Clínica médica", professional: "Dra. Beatriz Santos", location: "Unidade Jardins", status: "Confirmado" },
  { id: 2, date: "2026-10-22", time: "08h00", kind: "Exame presencial", title: "Eletrocardiograma", professional: "Equipe de exames", location: "Unidade Jardins", status: "Confirmado" },
  { id: 3, date: "2026-09-12", time: "11h00", kind: "Consulta presencial", title: "Clínica médica", professional: "Dra. Beatriz Santos", location: "Unidade Jardins", status: "Confirmado" },
  { id: 4, date: "2026-08-06", time: "15h30", kind: "Exame presencial", title: "Hemograma completo", professional: "Equipe de exames", location: "Unidade Centro", status: "Confirmado" },
  { id: 5, date: "2026-07-28", time: "10h00", kind: "Consulta presencial", title: "Dermatologia", professional: "Dra. Ana Ribeiro", location: "Unidade Centro", status: "Cancelado" },
];

const tabLabels = ["Próximos", "Histórico", "Cancelados"] as const;
type Tab = (typeof tabLabels)[number];
const monthNames = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const dayNames = ["D", "S", "T", "Q", "Q", "S", "S"];

function Calendar({ selectedDate, onSelect }: { selectedDate: string | null; onSelect: (date: string) => void }) {
  const [month, setMonth] = useState(new Date(2026, 9, 1));
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const cells = Array.from({ length: 42 }, (_, index) => {
    const day = index - firstDay + 1;
    return day > 0 && day <= days ? day : null;
  });
  const shiftMonth = (delta: number) => setMonth(new Date(year, monthIndex + delta, 1));

  return <section className="rounded-2xl border border-borda bg-white p-4 sm:p-5" aria-label="Calendário de agendamentos">
    <div className="mb-5 flex items-center justify-between"><h3 className="text-sm font-extrabold capitalize text-marinho">{monthNames[monthIndex]} {year}</h3><div className="flex gap-2"><button type="button" onClick={() => shiftMonth(-1)} aria-label="Mês anterior" className="flex size-7 items-center justify-center rounded-lg bg-iconesTopBar text-gray5 hover:text-bic"><i className="bi bi-chevron-left"/></button><button type="button" onClick={() => shiftMonth(1)} aria-label="Próximo mês" className="flex size-7 items-center justify-center rounded-lg bg-ceu text-white"><i className="bi bi-chevron-right"/></button></div></div>
    <div className="grid grid-cols-7 text-center">{dayNames.map((day, index) => <span key={`${day}-${index}`} className="py-2 text-[10px] font-semibold text-gray5">{day}</span>)}{cells.map((day, index) => {
      const date = day ? `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` : "";
      const selected = date === selectedDate;
      const hasAppointment = initialAppointments.some(item => item.date === date && item.status === "Confirmado");
      return <button key={index} type="button" disabled={!day} onClick={() => day && onSelect(date)} className={`mx-auto flex size-8 items-center justify-center rounded-lg text-[10px] ${selected ? "bg-ceu font-bold text-white" : hasAppointment ? "font-bold text-bic hover:bg-iconesTopBar" : "text-gray5 hover:bg-iconesTopBar"}`}>{day}</button>;
    })}</div>
    <p className="mt-4 flex items-center gap-2 text-[10px] text-gray5"><span className="size-2 rounded-full bg-bic"/>Próxima consulta: 19 de outubro</p>
  </section>;
}

function AppointmentCard({ appointment, onCancel, onDetails }: { appointment: Appointment; onCancel: (id: number) => void; onDetails: (appointment: Appointment) => void }) {
  const date = new Date(`${appointment.date}T12:00:00`);
  const month = new Intl.DateTimeFormat("pt-BR", { month: "short" }).format(date).replace(".", "").toUpperCase();
  const weekday = new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(date).replace(".", "").toUpperCase();
  return <article className="rounded-2xl border border-borda bg-white p-4 sm:p-5">
    <div className="flex items-center justify-between gap-2"><span className="flex items-center gap-2 text-[11px] font-medium text-gray5"><i className="bi bi-building text-xs"/>{appointment.kind}</span><span className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${appointment.status === "Confirmado" ? "bg-iconesTopBar text-bic" : "bg-red/10 text-red"}`}>{appointment.status === "Confirmado" ? "✓ Confirmado" : "Cancelado"}</span></div>
    <div className="mt-4 flex items-center gap-4 border-b border-borda pb-4">
      <div className="flex h-[84px] w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-bic text-white"><span className="text-[9px] text-baby">{month}</span><span className="text-2xl font-extrabold leading-tight">{date.getDate()}</span><span className="text-[9px] text-baby">{weekday}</span></div>
      <div className="min-w-0"><h3 className="text-base font-extrabold text-marinho sm:text-lg">{appointment.title}</h3><p className="mt-1 flex items-center gap-1.5 text-[10px] text-gray5"><i className="bi bi-person-fill text-bic"/>{appointment.professional}</p><p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[10px] text-gray5"><i className="bi bi-clock text-bic"/>{new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "short", year: "numeric" }).format(date)} · {appointment.time} · {appointment.location}</p></div>
    </div>
    <div className="flex flex-wrap items-center gap-2 pt-3"><button type="button" onClick={() => onDetails(appointment)} className="flex items-center gap-1.5 rounded-lg border border-borda bg-iconesTopBar px-3 py-2 text-[10px] font-bold text-bic hover:bg-icone"><i className="bi bi-eye"/>Ver detalhes</button><Link to={appointment.kind === "Exame presencial" ? "/agendar-exames1" : "/agendar-consulta1"} className="flex items-center gap-1.5 rounded-lg border border-borda bg-iconesTopBar px-3 py-2 text-[10px] font-bold text-bic hover:bg-icone"><i className="bi bi-calendar2-check"/>Reagendar</Link>{appointment.status === "Confirmado" && <button type="button" onClick={() => onCancel(appointment.id)} className="ml-auto px-2 py-2 text-[10px] font-semibold text-gray5 hover:text-red">Cancelar agendamento</button>}</div>
  </article>;
}

export default function MeusAgendamentos() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [tab, setTab] = useState<Tab>("Próximos");
  const [kind, setKind] = useState("Consultas e exames");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [details, setDetails] = useState<Appointment | null>(null);
  const visibleAppointments = useMemo(() => appointments.filter(item => {
    const matchesTab = tab === "Próximos" ? item.date >= "2026-10-01" && item.status === "Confirmado" : tab === "Histórico" ? item.date < "2026-10-01" && item.status === "Confirmado" : item.status === "Cancelado";
    const matchesKind = kind === "Consultas e exames" || (kind === "Consultas" ? item.kind.startsWith("Consulta") : item.kind.startsWith("Exame"));
    const matchesDate = !selectedDate || item.date === selectedDate;
    return matchesTab && matchesKind && matchesDate;
  }), [appointments, tab, kind, selectedDate]);
  const counts = { Próximos: appointments.filter(a => a.date >= "2026-10-01" && a.status === "Confirmado").length, Histórico: appointments.filter(a => a.date < "2026-10-01" && a.status === "Confirmado").length, Cancelados: appointments.filter(a => a.status === "Cancelado").length };

  return <Layout title="Meus agendamentos">
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-extrabold text-marinho sm:text-3xl">Meus agendamentos</h2><p className="mt-1 text-xs text-gray5">Veja seus próximos encontros e gerencie cada etapa com tranquilidade.</p></div><Link to="/agendar-consulta1" className="flex items-center gap-2 rounded-lg bg-bic px-4 py-2.5 text-[11px] font-bold text-white hover:bg-safira"><i className="bi bi-plus-circle"/>Novo agendamento</Link></div>
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_238px] lg:grid-cols-[minmax(0,1fr)_238px]">
        <div className="flex rounded-xl bg-[#d7e5f1] p-1"><div role="tablist" aria-label="Filtrar agendamentos" className="grid w-full grid-cols-3">{tabLabels.map(label => <button key={label} type="button" role="tab" aria-selected={tab === label} onClick={() => { setTab(label); setSelectedDate(null); }} className={`rounded-lg px-2 py-2.5 text-[10px] font-semibold transition ${tab === label ? "bg-white text-bic shadow-sm" : "text-gray5 hover:text-bic"}`}>{label} ({counts[label]})</button>)}</div></div>
        <label className="relative"><span className="sr-only">Tipo de atendimento</span><select value={kind} onChange={event => setKind(event.target.value)} className="w-full appearance-none rounded-lg border border-borda bg-white px-3 py-3 text-[10px] text-marinho"><option>Consultas e exames</option><option>Consultas</option><option>Exames</option></select><span className="pointer-events-none absolute left-3 top-1 -translate-y-0 text-[8px] text-gray5">Tipo de atendimento</span><i className="bi bi-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray5"/></label>
      </div>
      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_250px] lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_288px]">
        <div className="space-y-3">{visibleAppointments.length ? visibleAppointments.map(item => <AppointmentCard key={item.id} appointment={item} onDetails={setDetails} onCancel={id => setAppointments(current => current.map(a => a.id === id ? { ...a, status: "Cancelado" } : a))}/>) : <div className="rounded-2xl border border-borda bg-white p-8 text-center text-xs text-gray5">Nenhum agendamento encontrado nesta categoria.</div>}
          <div className="flex items-center gap-2 rounded-lg bg-[#d7e5f1] px-3 py-3 text-[10px] text-safira"><i className="bi bi-calendar2-check text-sm text-bic"/>Precisa mudar seus planos? Reagende ou cancele com antecedência para liberar o horário a outra pessoa.</div>
        </div>
        <aside className="space-y-4"><Calendar selectedDate={selectedDate} onSelect={date => setSelectedDate(current => current === date ? null : date)}/><section className="rounded-2xl border border-borda bg-gradient-to-br from-[#edf3fa] to-[#d7e5f1] p-4"><span className="flex size-9 items-center justify-center rounded-xl bg-bic text-white"><i className="bi bi-clipboard2-check"/></span><h3 className="mt-3 text-sm font-extrabold text-marinho">Antes de sair de casa</h3><ul className="mt-3 space-y-2.5 text-[10px] text-gray5">{["Separe um documento com foto.", "Confira o endereço e o horário.", "Veja o preparo do seu exame."].map(text => <li key={text} className="flex items-center gap-2"><i className="bi bi-check-circle-fill text-sm text-bic"/>{text}</li>)}</ul></section></aside>
      </div>
      <p className="pt-1 text-center text-[9px] text-gray5/60">Ambiente demonstrativo · Todos os dados são fictícios. | Privacidade · Acessibilidade · Ajuda</p>
    </div>
    {details && <div role="presentation" onClick={() => setDetails(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-marinho/50 p-4"><section role="dialog" aria-modal="true" aria-labelledby="appointment-details" onClick={event => event.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"><div className="flex items-center justify-between"><h2 id="appointment-details" className="text-lg font-extrabold text-marinho">Detalhes do agendamento</h2><button type="button" onClick={() => setDetails(null)} aria-label="Fechar" className="text-gray5"><i className="bi bi-x-lg"/></button></div><p className="mt-4 font-bold text-bic">{details.title}</p><p className="mt-2 text-xs leading-6 text-gray5">{details.kind}<br/>{details.professional}<br/>{new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date(`${details.date}T12:00:00`))} · {details.time}<br/>{details.location}</p></section></div>}
  </Layout>;
}
