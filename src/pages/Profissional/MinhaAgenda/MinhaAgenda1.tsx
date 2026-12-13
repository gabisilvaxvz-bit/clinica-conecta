import { useState } from "react";
import ProfessionalSidebar from "@components/ProfessionalSidebar";
import ProfessionalTopbar from "@components/ProfessionalTopbar";
import MinhaAgenda2 from "./MinhaAgenda2";

const appointmentsByDay = {
  5: [
    { time: "08:30", initials: "AS", name: "Ana Souza", type: "Consulta cardiológica", status: "Confirmado" },
    { time: "10:00", initials: "MF", name: "Marcos Freire", type: "Retorno", status: "Aguardando" },
  ],
  16: [
    { time: "14:00", initials: "LP", name: "Laura Pereira", type: "Avaliação cardiológica", status: "Confirmado" },
    { time: "15:30", initials: "RC", name: "Rafael Costa", type: "Consulta de retorno", status: "Aguardando" },
  ],
  18: [
  { time: "08:00", initials: "MO", name: "Marina Oliveira", type: "Consulta de retorno", status: "Confirmado" },
  { time: "09:00", initials: "RN", name: "Roberto Nunes", type: "Retorno pós-exame", status: "Em atendimento" },
  { time: "10:00", initials: "CH", name: "Carlos Henrique", type: "Avaliação cardiológica", status: "Confirmado" },
  { time: "13:30", initials: "BA", name: "Beatriz Almeida", type: "Primeira consulta", status: "Aguardando" },
  { time: "15:00", initials: "LG", name: "Lucas Galdino", type: "Consulta de rotina", status: "Aguardando" },
  { time: "16:00", initials: "GN", name: "Gabriel Neves", type: "Retorno pós-exame", status: "Aguardando" },
  ],
  24: [
    { time: "09:00", initials: "PC", name: "Paula Carvalho", type: "Consulta de retorno", status: "Confirmado" },
    { time: "11:00", initials: "FA", name: "Felipe Alves", type: "Avaliação cardiológica", status: "Aguardando" },
  ],
  26: [
    { time: "13:00", initials: "BC", name: "Bruna Costa", type: "Consulta cardiológica", status: "Confirmado" },
  ],
} as const;

const weekdays = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const scheduledDays = Object.keys(appointmentsByDay).map(Number);

export default function MinhaAgenda1() {
  const [month, setMonth] = useState(new Date(2026, 5, 1));
  const [selectedDay, setSelectedDay] = useState(18);
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const numberOfDays = new Date(year, monthIndex + 1, 0).getDate();
  const selectedAppointments = year === 2026 && monthIndex === 5 ? appointmentsByDay[selectedDay as keyof typeof appointmentsByDay] ?? [] : [];
  const calendarCells = Array.from({ length: Math.ceil((firstWeekday + numberOfDays) / 7) * 7 }, (_, index) => {
    const day = index - firstWeekday + 1;
    return day > 0 && day <= numberOfDays ? day : null;
  });

  const shiftMonth = (direction: number) => {
    setMonth(current => new Date(current.getFullYear(), current.getMonth() + direction, 1));
    setSelectedDay(1);
  };

  return <div className="min-h-screen bg-fundo font-sans text-marinho">
    <ProfessionalSidebar />
    <div className="min-h-screen lg:ml-sidebar">
      <ProfessionalTopbar title="Minha agenda" />
      <main className="space-y-6 p-4 sm:p-6 lg:p-7">
        <p className="text-xs text-gray5">Organize seus horários e acompanhe os atendimentos programados.</p>

        <section className="grid items-start gap-6 lg:grid-cols-[minmax(300px,0.75fr)_minmax(0,1.45fr)]">
          <div className="rounded-xl border border-borda bg-white p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between"><button type="button" onClick={() => shiftMonth(-1)} aria-label="Mês anterior" className="flex size-8 items-center justify-center rounded-lg bg-iconesTopBar text-bic hover:bg-icone"><i className="bi bi-chevron-left"/></button><h2 className="text-sm font-extrabold text-safira">{months[monthIndex]} {year}</h2><button type="button" onClick={() => shiftMonth(1)} aria-label="Próximo mês" className="flex size-8 items-center justify-center rounded-lg bg-iconesTopBar text-bic hover:bg-icone"><i className="bi bi-chevron-right"/></button></div>
            <div className="grid grid-cols-7 text-center">{weekdays.map((day, index) => <span key={`${day}-${index}`} className="py-2 text-[10px] font-semibold text-gray5">{day}</span>)}{calendarCells.map((day, index) => <button key={index} type="button" disabled={!day} onClick={() => day && setSelectedDay(day)} className={`relative mx-auto flex size-8 items-center justify-center rounded-md text-[11px] ${selectedDay === day ? "bg-bic font-bold text-white" : day ? "text-gray2 hover:bg-iconesTopBar" : "text-transparent"}`}>{day}{day && year === 2026 && monthIndex === 5 && scheduledDays.includes(day) && selectedDay !== day && <i className="absolute bottom-0.5 size-1 rounded-full bg-ceu" aria-hidden="true"/>}</button>)}</div>
            <div className="mt-4 border-t border-borda pt-3"><p className="flex items-center gap-2 text-[10px] text-gray5"><i className="size-2 rounded-full bg-ceu"/>Com atendimentos</p><p className="mt-1 flex items-center gap-2 text-[10px] text-gray5"><i className="size-2 rounded-full bg-bic"/>Dia selecionado</p></div>
          </div>

          {selectedAppointments.length > 0 ? <div className="overflow-hidden rounded-xl border border-borda bg-white">
            <div className="px-4 py-3"><h2 className="text-xs font-extrabold text-marinho">{selectedDay} de {months[monthIndex].toLocaleLowerCase("pt-BR")}, {new Intl.DateTimeFormat("pt-BR", { weekday: "long" }).format(new Date(year, monthIndex, selectedDay))}</h2><p className="mt-1 text-xs text-gray5">{selectedAppointments.length} atendimentos programados</p></div>
            <div className="overflow-x-auto">
              <div className="min-w-[620px]">
                <div className="grid grid-cols-[70px_minmax(150px,1fr)_minmax(150px,1fr)_auto] gap-2 bg-[#e9e9e9] px-4 py-3 text-[9px] font-medium text-gray5"><span className="text-center">HORÁRIO</span><span className="text-center">PACIENTE</span><span className="text-center">ATENDIMENTO</span><span className="min-w-[110px] text-center">STATUS</span></div>
                {selectedAppointments.map(item => <div key={item.time} className="grid grid-cols-[70px_minmax(150px,1fr)_minmax(150px,1fr)_auto] items-center gap-2 border-t border-borda px-4 py-2"><span className="text-center text-[9px] font-extrabold text-bic">{item.time}</span><span className="flex min-w-0 items-center justify-center gap-1.5"><span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white ${item.initials === "CH" ? "bg-[#7ca5ff]" : ["BA", "LG", "GN"].includes(item.initials) ? "bg-[#0639a6]" : "bg-[#4778db]"}`}>{item.initials}</span><b className="truncate text-[9px] text-marinho">{item.name}</b></span><span className="truncate text-center text-[9px] text-gray2">{item.type}</span><span className={`flex min-w-[110px] items-center justify-center gap-2 rounded-full bg-[#e2f7fc] px-2 py-1.5 text-[9px] font-bold ${item.status === "Em atendimento" ? "text-green-600" : item.status === "Aguardando" ? "text-[#d56843]" : "text-bic"}`}><i className={`bi bi-circle-fill text-[8px] ${item.status === "Em atendimento" ? "text-green-400" : item.status === "Aguardando" ? "text-[#d56843]" : "text-bic"}`}/>{item.status}</span></div>)}
              </div>
            </div>
          </div> : <MinhaAgenda2 />}
        </section>
      </main>
    </div>
  </div>;
}
