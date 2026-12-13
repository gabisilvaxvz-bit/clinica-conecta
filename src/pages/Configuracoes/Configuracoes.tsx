import { useState } from "react";
import Layout from "../../components/Layout";

type ToggleProps = {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
};

function ToggleSwitch({ checked, label, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-10 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bic ${
        checked ? "bg-bic" : "bg-baby"
      }`}
    >
      <span
        className={`inline-block size-4 rounded-full bg-white shadow-sm transition-transform ${
          checked ? "translate-x-[22px]" : "translate-x-[2px]"
        }`}
      />
    </button>
  );
}

type PreferenceRowProps = {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function PreferenceRow({ title, description, checked, onChange }: PreferenceRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-borda py-3">
      <div>
        <p className="text-sm font-bold text-marinho">{title}</p>
        <p className="mt-0.5 text-[11px] leading-4 text-gray5">{description}</p>
      </div>
      <ToggleSwitch label={title} checked={checked} onChange={onChange} />
    </div>
  );
}

function CardHeading({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-iconesTopBar text-bic">
        <i className={`bi ${icon}`}
          style={{ WebkitTextStroke: "1px" }}
          aria-hidden="true" />
      </span>
      <div>
        <h2 className="text-lg font-extrabold text-marinho">{title}</h2>
        <p className="text-[11px] leading-4 text-gray5">{description}</p>
      </div>
    </div>
  );
}

const cardClass = "rounded-xl border border-borda bg-white p-4";

export default function Configuracoes() {
  const [notificacoes, setNotificacoes] = useState({
    email: true,
    sms: true,
    whatsapp: false,
    resultados: true,
  });
  const [acessibilidade, setAcessibilidade] = useState({
    idioma: "pt-BR",
    tamanhoTexto: "padrao",
    contrasteAmpliado: false,
    reduzirAnimacoes: true,
  });
  const [salvo, setSalvo] = useState(false);

  const alterarNotificacao = (chave: keyof typeof notificacoes, valor: boolean) => {
    setNotificacoes((atual) => ({ ...atual, [chave]: valor }));
    setSalvo(false);
  };

  const alterarAcessibilidade = <K extends keyof typeof acessibilidade>(
    chave: K,
    valor: (typeof acessibilidade)[K],
  ) => {
    setAcessibilidade((atual) => ({ ...atual, [chave]: valor }));
    setSalvo(false);
  };

  const restaurarPadrao = () => {
    setNotificacoes({ email: true, sms: true, whatsapp: false, resultados: true });
    setAcessibilidade({
      idioma: "pt-BR",
      tamanhoTexto: "padrao",
      contrasteAmpliado: false,
      reduzirAnimacoes: true,
    });
    setSalvo(false);
  };

  return (
    <Layout title="Configurações">
      <div className="mx-auto w-full max-w-8xl">
        <div className="mb-5">
          <h1 className="text-2xl font-extrabold text-marinho">Configurações</h1>
          <p className="text-xs text-gray5">
            Personalize sua experiência e escolha como quer se conectar com a clínica.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <section className="max-w-5xl rounded-xl border border-borda bg-white px-6 pt-6 pb-3">
              <CardHeading
                icon="bi-bell"
                title="Notificações e lembretes"
                description="Escolha os avisos que ajudam a organizar seu cuidado."
              />
              <PreferenceRow
                title="Lembretes por e-mail"
                description="Confirmações e lembretes dos seus agendamentos."
                checked={notificacoes.email}
                onChange={(valor) => alterarNotificacao("email", valor)}
              />
              <PreferenceRow
                title="Lembretes por SMS"
                description="Avisos no celular cadastrado no seu perfil."
                checked={notificacoes.sms}
                onChange={(valor) => alterarNotificacao("sms", valor)}
              />
              <PreferenceRow
                title="Mensagens por WhatsApp"
                description="Autorizar lembretes de atendimento neste canal."
                checked={notificacoes.whatsapp}
                onChange={(valor) => alterarNotificacao("whatsapp", valor)}
              />
              <PreferenceRow
                title="Avisos de resultados"
                description="Receber um aviso quando um documento for liberado, sem detalhes clínicos na mensagem."
                checked={notificacoes.resultados}
                onChange={(valor) => alterarNotificacao("resultados", valor)}
              />
            </section>

            <section className="rounded-xl border border-borda bg-white px-6 pt-6 pb-3">
              <CardHeading
                icon="bi-universal-access"
                title="Leitura e acessibilidade"
                description="Adapte a interface às suas preferências visuais."
              />
              <div className="mb-2 grid grid-cols-1 gap-4 border-t border-borda pt-3 sm:grid-cols-2">
                <label className="block text-[10px] font-semibold uppercase text-gray5">
                  Idioma
                  <select
                    value={acessibilidade.idioma}
                    onChange={(evento) => alterarAcessibilidade("idioma", evento.target.value)}
                    className="mt-1 block w-full rounded-lg border border-borda bg-white px-2 py-2 text-xs font-normal normal-case text-marinho outline-none focus:border-bic focus:ring-1 focus:ring-bic"
                  >
                    <option value="pt-BR">Português (Brasil)</option>
                    <option value="en-US">English (US)</option>
                    <option value="es">Español</option>
                  </select>
                </label>
                <label className="block text-[10px] font-semibold uppercase text-gray5">
                  Tamanho do texto
                  <select
                    value={acessibilidade.tamanhoTexto}
                    onChange={(evento) => alterarAcessibilidade("tamanhoTexto", evento.target.value)}
                    className="mt-1 block w-full rounded-lg border border-borda bg-white px-2 py-2 text-xs font-normal normal-case text-marinho outline-none focus:border-bic focus:ring-1 focus:ring-bic"
                  >
                    <option value="pequeno">Pequeno</option>
                    <option value="padrao">Padrão</option>
                    <option value="grande">Grande</option>
                  </select>
                </label>
              </div>
              <PreferenceRow
                title="Contraste ampliado"
                description="Destacar textos e controles para facilitar a leitura."
                checked={acessibilidade.contrasteAmpliado}
                onChange={(valor) => alterarAcessibilidade("contrasteAmpliado", valor)}
              />
              <PreferenceRow
                title="Reduzir animações"
                description="Preferir uma navegação com menos movimento."
                checked={acessibilidade.reduzirAnimacoes}
                onChange={(valor) => alterarAcessibilidade("reduzirAnimacoes", valor)}
              />
            </section>

            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={restaurarPadrao}
                className="rounded-lg border border-borda bg-white px-4 py-2 text-[11px] font-semibold text-gray5 transition hover:bg-iconesTopBar"
              >
                Restaurar padrão
              </button>
              <button
                type="button"
                onClick={() => setSalvo(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-ceu px-4 py-2 text-[11px] font-bold text-white transition hover:bg-bic"
              >
                <i className="bi bi-check2" aria-hidden="true" />
                {salvo ? "Preferências salvas" : "Salvar preferências"}
              </button>
            </div>
          </div>

          <aside className="space-y-3 lg:col-span-4">
              <section className="flex min-h-[240px] w-full flex-col rounded-xl border border-borda bg-white p-5">
                <CardHeading icon="bi-lock" title="Segurança da conta" description="" />
                  <p className="text-[11px] leading-4 text-gray5">
                    Mantenha sua senha pessoal e não compartilhe o acesso ao portal.
                  </p>
                  <button type="button" className="mt-2 w-full rounded-lg border border-borda bg-iconesTopBar px-3 py-2 text-[11px] font-bold text-bic transition hover:bg-icone">
                    Alterar senha
                  </button>
                
              <div className="mt-auto border-t border-borda pt-3">
                <p className="text-[9px] font-semibold uppercase text-gray5">Sessão atual</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-iconesTopBar text-gray5"><i className="bi bi-display" aria-hidden="true" /></span>
                  <p className="text-[11px] font-semibold text-marinho">Chrome · Computador<span className="block text-[10px] font-normal text-gray5">São Paulo · Exemplo ilustrativo</span></p>
                </div>
                <button type="button" className="mt-2 text-[10px] font-bold text-bic hover:underline">➜ &nbsp;Encerrar outras sessões</button>
              </div>
            </section>

            <section className="flex min-h-[220px] w-full flex-col rounded-xl border border-borda bg-white p-5">
              <CardHeading icon="bi-shield-check" title="Privacidade e permissões" description="" />
              <p className="mb-3 text-[11px] leading-4 text-gray5">
                Saiba como suas informações são usadas e gerencie suas autorizações. Os avisos de atendimento são separados de conteúdos institucionais.
              </p>
              <div className="mt-auto">
                {[
                  "Gerenciar autorizações",
                  "Consultar política de privacidade",
                  "Solicitar cópia dos meus dados",
                ].map((item) => (
                  <button key={item} type="button" className="flex w-full items-center justify-between border-t border-borda py-2 text-left text-[10px] font-bold text-bic hover:underline">
                    {item}<i className="bi bi-chevron-right" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </section>

            <section className="flex min-h-[112px] w-full flex-col rounded-xl bg-safira p-5 text-white">
              <h2 className="text-xs font-bold">Gerenciar minha conta</h2>
              <p className="mt-2 text-[10px] leading-4 text-baby">
                Para solicitar o encerramento da conta, fale com a equipe responsável pelo portal.
              </p>
              <button type="button" className="mt-auto pt-2 text-left text-[10px] font-semibold text-baby hover:underline">➜ &nbsp;Solicitar atendimento</button>
            </section>
          </aside>
        </div>

        <footer className="py-4 text-center text-[9px] text-gray5">
          Ambiente demonstrativo · Todos os dados são fictícios. | Privacidade · Acessibilidade · Ajuda
        </footer>
      </div>
    </Layout>
  );
}
