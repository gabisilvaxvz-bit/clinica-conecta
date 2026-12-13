import logo from "@assets/logo.svg";
import { Link, useLocation } from "react-router-dom";

const menu = [
  ["Início", "bi-house-door", "/profissional"],
  ["Minha agenda", "bi-calendar-week", "/profissional/agenda"],
  ["Exames", "bi-file-medical", "/profissional/exames"],
  ["Resultado de exames", "bi-clipboard2-pulse", "/profissional/resultados"],
  ["Meus atendimentos", "bi-list-ul", "/profissional/atendimentos"],
  ["Encaminhamentos", "bi-send", "/profissional/encaminhamentos"],
  ["Fila online", "bi-people", "/profissional/fila-online"],
  ["Pacientes", "bi-people", "/profissional/pacientes"],
  ["Meu perfil", "bi-person", "/profissional/perfil"],
  ["Configurações", "bi-gear", "/profissional/configuracoes"],
];

export default function ProfessionalSidebar() {
  const { pathname } = useLocation();
  const isActive = (path: string) => path === "/profissional" ? pathname === path : pathname === path || pathname.startsWith(`${path}/`);

  return <>
    <aside className="fixed inset-y-0 left-0 hidden w-sidebar flex-col bg-marinho p-4 text-white lg:flex">
      <img src={logo} alt="Clínica Conecta" className="mb-6 h-8 w-auto self-start object-contain"/>
      <p className="mb-2 text-[13px] uppercase text-gray5">Área do profissional</p>
      <p className="mb-3 text-[12px] font-bold tracking-wide text-baby">MENU</p>
      <nav className="flex flex-col gap-1" aria-label="Menu profissional">
        {menu.map(([label, icon, to]) => <Link key={label} to={to} aria-current={isActive(to) ? "page" : undefined} className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[12px] transition hover:bg-bic ${isActive(to) ? "bg-bic font-semibold text-white" : "text-gray5"}`}><i className={`bi ${icon} text-xs`} aria-hidden="true"/>{label}</Link>)}
      </nav>
      <Link to="/" className="mt-6 flex items-center gap-2 px-2 py-2 text-[12px] text-red"><i className="bi bi-box-arrow-right" aria-hidden="true"/>Sair</Link>
    </aside>
    <div className="bg-marinho text-white lg:hidden">
      <div className="flex h-14 items-center px-4"><img src={logo} alt="Clínica Conecta" className="h-8 w-auto object-contain"/></div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3" aria-label="Menu profissional">
        {menu.map(([label, icon, to]) => <Link key={label} to={to} aria-current={isActive(to) ? "page" : undefined} className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs ${isActive(to) ? "bg-bic text-white" : "text-gray5"}`}><i className={`bi ${icon}`} aria-hidden="true"/>{label}</Link>)}
      </nav>
    </div>
  </>;
}
