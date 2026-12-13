interface ProfessionalTopbarProps {
  title: string;
}

export default function ProfessionalTopbar({ title }: ProfessionalTopbarProps) {
  return <header className="flex min-h-[53px] items-center justify-between border-b border-borda bg-white px-4 py-2 sm:px-6">
    <div><span className="text-[12px] text-gray5">Área do profissional</span><h1 className="text-sm font-extrabold leading-tight text-marinho">{title}</h1></div>
    <div className="flex items-center gap-3">
      <button type="button" aria-label="Notificações" className="flex size-9 items-center justify-center rounded-lg bg-iconesTopBar text-safira"><i className="bi bi-bell" aria-hidden="true"/></button>
      <button type="button" className="flex items-center gap-2 rounded-lg bg-iconesTopBar p-1.5 text-left">
        <span className="flex size-8 items-center justify-center rounded-lg bg-bic text-[12px] font-bold text-white">HM</span>
        <span className="hidden text-[13px] sm:block"><b className="block text-marinho">Dra. Helena Martins</b><span className="text-gray5">Cardiologista</span></span>
        <i className="bi bi-chevron-down text-[13px] text-gray5" aria-hidden="true"/>
      </button>
    </div>
  </header>;
}
