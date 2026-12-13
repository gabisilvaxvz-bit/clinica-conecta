
import { useState } from 'react';
import Layout from '@components/Layout';
import './filaOnline.css';

type EtapaStatus = 'concluida' | 'atual' | 'pendente';

interface Etapa {
  id: string;
  titulo: string;
  detalhe: string;
  status: EtapaStatus;
  icone: string;
}

interface CanalAlerta {
  id: 'sms' | 'email' | 'push';
  label: string;
  ativo: boolean;
}

// Dados fictícios. Troque por dados vindos da API quando tiver.
const fila = {
  posicao: 3,
  esperaMin: 12,
  esperaMax: 18,
  pessoasNaFrente: 2,
  checkin: '09h12',
  data: '19 out 2026',
  status: 'Aguardando',
};

const atendimento = {
  paciente: 'Milena Mattos',
  consulta: 'Clínica médica · Dra. Beatriz Santos',
  agendadoPara: '19 out 2026 · 09h30',
  local: 'Unidade Centro · Sala de espera',
};

const etapas: Etapa[] = [
  {
    id: 'chegada',
    titulo: 'Chegada confirmada',
    detalhe: '09h12 · Recepção',
    status: 'concluida',
    icone: 'bi-check-circle',
  },
  {
    id: 'chamada',
    titulo: 'Aguardando chamada',
    detalhe: 'Você está aqui',
    status: 'atual',
    icone: 'bi-clock',
  },
  {
    id: 'atendimento',
    titulo: 'Em atendimento',
    detalhe: 'Aguarde a equipe',
    status: 'pendente',
    icone: 'bi-heart-pulse',
  },
];

const alertasIniciais: CanalAlerta[] = [
  { id: 'sms', label: 'SMS', ativo: true },
  { id: 'email', label: 'E-mail', ativo: true },
  { id: 'push', label: 'Push', ativo: false },
];

const doisDigitos = (n: number) => String(n).padStart(2, '0');

const horaAtual = () => {
  const agora = new Date();
  return `${doisDigitos(agora.getHours())}h${doisDigitos(agora.getMinutes())}`;
};

export default function FilaOnline() {
  const [atualizadoEm, setAtualizadoEm] = useState('09h18');
  const [atualizando, setAtualizando] = useState(false);
  const [alertas, setAlertas] = useState<CanalAlerta[]>(alertasIniciais);

  const atualizarFila = () => {
    setAtualizando(true);
    // TODO: buscar a posição atualizada na API
    setTimeout(() => {
      setAtualizadoEm(horaAtual());
      setAtualizando(false);
    }, 600);
  };

  const alternarAlerta = (id: CanalAlerta['id']) => {
    setAlertas((atuais) =>
      atuais.map((a) => (a.id === id ? { ...a, ativo: !a.ativo } : a))
    );
  };

  return (
    <Layout title="Fila Online">
      <div className="fo-page">
        {/* Cabeçalho da página */}
        <header className="fo-header">
          <div>
            <h1 className="fo-title">Fila online</h1>
            <p className="fo-subtitle">
              Acompanhe a espera após o check-in e fique por perto para sua
              chamada.
            </p>
          </div>

          <button
            type="button"
            className="btn fo-btn-atualizar"
            onClick={atualizarFila}
            disabled={atualizando}
          >
            <i
              className={`bi bi-arrow-repeat ${atualizando ? 'fo-girando' : ''}`}
              aria-hidden="true"
            ></i>
            Atualizar fila
          </button>
        </header>

        {/* Faixa de check-in */}
        <div className="fo-banner">
          <div className="fo-banner-texto">
            <span className="fo-dot" aria-hidden="true"></span>
            <span>
              Você está na fila · Check-in realizado às {fila.checkin}
            </span>
          </div>
          <span className="fo-banner-data">
            {fila.data} · Atualizado às {atualizadoEm}
          </span>
        </div>

        <div className="row g-4">
          {/* Coluna principal */}
          <div className="col-12 col-xl-8">
            {/* Card azul com a posição */}
            <section className="fo-hero">
              <div className="fo-hero-topo">
                <h2 className="fo-hero-titulo">Seu atendimento está chegando.</h2>
                <span className="fo-badge">{fila.status}</span>
              </div>

              <div className="row align-items-end fo-hero-corpo">
                <div className="col-12 col-md-5">
                  <div className="fo-posicao-numero">
                    {doisDigitos(fila.posicao)}
                  </div>
                  <div className="fo-posicao-texto">sua posição na fila</div>
                </div>

                <div className="col-12 col-md-7">
                  <i className="bi bi-clock fo-hero-icone" aria-hidden="true"></i>
                  <div className="fo-tempo">
                    {fila.esperaMin}–{fila.esperaMax} min
                  </div>
                  <div className="fo-tempo-detalhe">
                    Espera estimada · {fila.pessoasNaFrente} pessoas à sua frente
                  </div>
                </div>
              </div>

              <p className="fo-hero-aviso">
                A previsão pode variar conforme a duração dos atendimentos e as
                prioridades assistenciais. Sua posição não é uma garantia de
                horário.
              </p>
            </section>

            {/* Cada passo */}
            <section className="fo-card">
              <h2 className="fo-card-titulo">Cada passo</h2>

              <div className="row g-4">
                {etapas.map((etapa) => (
                  <div className="col-12 col-md-4" key={etapa.id}>
                    <div className={`fo-etapa fo-etapa-${etapa.status}`}>
                      <span className="fo-etapa-icone">
                        <i className={`bi ${etapa.icone}`} aria-hidden="true"></i>
                      </span>
                      <div className="fo-etapa-titulo">{etapa.titulo}</div>
                      <div className="fo-etapa-detalhe">{etapa.detalhe}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Aviso */}
            <div className="fo-aviso">
              <i className="bi bi-bell" aria-hidden="true"></i>
              <span>
                Permaneça na unidade e acompanhe a chamada da equipe. A fila
                online é um apoio, não substitui as orientações da recepção.
              </span>
            </div>
          </div>

          {/* Coluna lateral */}
          <div className="col-12 col-xl-4">
            <section className="fo-card">
              <h2 className="fo-card-titulo">Seu atendimento de hoje</h2>

              <dl className="fo-dados">
                <div>
                  <dt>Paciente</dt>
                  <dd>{atendimento.paciente}</dd>
                </div>
                <div>
                  <dt>Consulta</dt>
                  <dd>{atendimento.consulta}</dd>
                </div>
                <div>
                  <dt>Agendado para</dt>
                  <dd>{atendimento.agendadoPara}</dd>
                </div>
                <div>
                  <dt>Onde aguardar</dt>
                  <dd>{atendimento.local}</dd>
                </div>
              </dl>

              <p className="fo-nota">
                A sala de atendimento será informada pela equipe no momento da
                chamada.
              </p>
            </section>

            <section className="fo-card">
              <h2 className="fo-card-titulo fo-card-titulo-pequeno">Alertas</h2>

              <div className="fo-alertas">
                {alertas.map((alerta) => (
                  <div className="fo-alerta-item" key={alerta.id}>
                    <label htmlFor={`alerta-${alerta.id}`}>{alerta.label}</label>
                    <div className="form-check form-switch m-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id={`alerta-${alerta.id}`}
                        checked={alerta.ativo}
                        onChange={() => alternarAlerta(alerta.id)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className="fo-footer">
          Ambiente demonstrativo · Todos os dados são fictícios. |{' '}
          <a href="#privacidade">Privacidade</a> ·{' '}
          <a href="#acessibilidade">Acessibilidade</a> ·{' '}
          <a href="#ajuda">Ajuda</a>
        </footer>
      </div>
    </Layout>
  );
}