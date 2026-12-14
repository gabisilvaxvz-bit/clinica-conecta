import { useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import Layout from '@components/Layout';
import './meuPerfil.css';

interface DadosPerfil {
  nomeCompleto: string;
  nomeSocial: string;
  dataNascimento: string; // formato AAAA-MM-DD (input type="date")
  celular: string;
  email: string;
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
  emergenciaNome: string;
  emergenciaTelefone: string;
}

// Dados fictícios. Troque por dados vindos da API quando tiver.
const dadosIniciais: DadosPerfil = {
  nomeCompleto: 'Milena Mattos',
  nomeSocial: '',
  dataNascimento: '2010-01-01',
  celular: '(11) 90000-0042',
  email: 'milena.matos@gmail.com',
  cep: '00000-000',
  logradouro: 'Rua das Flores',
  numero: '42',
  complemento: 'Apartamento 12',
  bairro: 'Jardins',
  cidade: 'São Paulo',
  estado: 'SP',
  emergenciaNome: 'Rafael Lima · Irmão',
  emergenciaTelefone: '(11) 90000-0085',
};

const cpfMascarado = '•••.•••.•••-42';

const estados = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

const apenasDigitos = (valor: string) => valor.replace(/\D/g, '');

const mascararTelefone = (valor: string) => {
  const d = apenasDigitos(valor).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

const mascararCep = (valor: string) => {
  const d = apenasDigitos(valor).slice(0, 8);
  return d.length <= 5 ? d : `${d.slice(0, 5)}-${d.slice(5)}`;
};

const pegarIniciais = (nome: string) => {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return '';
  if (partes.length === 1) return partes[0][0].toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
};

interface CampoProps {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}

function Campo({ id, label, className = '', children }: CampoProps) {
  return (
    <div className={`mp-campo ${className}`}>
      <label htmlFor={id} className="mp-label">
        {label}
      </label>
      {children}
    </div>
  );
}

interface CabecalhoProps {
  icone: string;
  titulo: string;
}

function CabecalhoCard({ icone, titulo }: CabecalhoProps) {
  return (
    <div className="mp-card-cabecalho">
      <span className="mp-card-icone">
        <i className={`bi ${icone}`} aria-hidden="true"></i>
      </span>
      <h2 className="mp-card-titulo">{titulo}</h2>
    </div>
  );
}

export default function MeuPerfil() {
  const [salvo, setSalvo] = useState<DadosPerfil>(dadosIniciais);
  const [form, setForm] = useState<DadosPerfil>(dadosIniciais);
  const [salvando, setSalvando] = useState(false);

  const alterado = JSON.stringify(form) !== JSON.stringify(salvo);

  const atualizar =
    (campo: keyof DadosPerfil, mascara?: (v: string) => string) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const valor = mascara ? mascara(e.target.value) : e.target.value;
      setForm((atual) => ({ ...atual, [campo]: valor }));
    };

  const descartar = () => setForm(salvo);

  const salvar = (e: FormEvent) => {
    e.preventDefault();
    if (!alterado) return;
    setSalvando(true);
    // TODO: enviar os dados para a API
    setTimeout(() => {
      setSalvo(form);
      setSalvando(false);
    }, 600);
  };

  return (
    <Layout title="Meu Perfil">
      <div className="mp-page" translate="no">
        <header className="mp-header">
          <h1 className="mp-title">Meu perfil</h1>
          <p className="mp-subtitle">
            Mantenha seus dados atualizados para facilitar o contato e o
            atendimento.
          </p>
        </header>

        <form onSubmit={salvar} noValidate>
          <div className="mp-layout">
            {/* Coluna da esquerda */}
            <aside className="mp-lateral">
              <section className="mp-card mp-perfil-card">
                <div className="mp-avatar" aria-hidden="true">
                  {pegarIniciais(form.nomeCompleto)}
                </div>
                <h2 className="mp-perfil-nome">{form.nomeCompleto}</h2>
                <p className="mp-perfil-tipo">Paciente · Conta pessoal</p>

                <span className="mp-selo">
                  <i className="bi bi-check-circle" aria-hidden="true"></i>
                  E-mail verificado
                </span>

                <button type="button" className="mp-btn-foto">
                  <i className="bi bi-camera" aria-hidden="true"></i>
                  Alterar foto
                </button>

                <p className="mp-nota">
                  Este perfil apresenta dados fictícios para demonstrar o
                  portal.
                </p>
              </section>

              <section className="mp-controle">
                <span className="mp-controle-icone">
                  <i className="bi bi-shield-check" aria-hidden="true"></i>
                </span>
                <h2 className="mp-controle-titulo">Seus dados, seu controle.</h2>
                <p className="mp-controle-texto">
                  Gerencie as preferências de contato e as permissões de uso
                  dos seus dados em Configurações.
                </p>
                <a href="/configuracoes" className="mp-controle-link">
                  Ir para configurações
                  <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
              </section>
            </aside>

            {/* Coluna da direita */}
            <div className="mp-principal">
              {/* Dados pessoais */}
              <section className="mp-card">
                <CabecalhoCard icone="bi-person" titulo="Dados pessoais" />

                <div className="mp-grid mp-grid-2">
                  <Campo id="nomeCompleto" label="Nome completo" className="mp-span-2">
                    <input
                      id="nomeCompleto"
                      type="text"
                      className="mp-input"
                      value={form.nomeCompleto}
                      onChange={atualizar('nomeCompleto')}
                    />
                  </Campo>

                  <Campo id="nomeSocial" label="Nome social (opcional)">
                    <input
                      id="nomeSocial"
                      type="text"
                      className="mp-input"
                      placeholder="Não informado"
                      value={form.nomeSocial}
                      onChange={atualizar('nomeSocial')}
                    />
                  </Campo>

                  <Campo id="cpf" label="CPF">
                    <div className="mp-input-icone">
                      <input
                        id="cpf"
                        type="text"
                        className="mp-input"
                        value={cpfMascarado}
                        readOnly
                      />
                      <i className="bi bi-lock" aria-hidden="true"></i>
                    </div>
                  </Campo>

                  <Campo id="dataNascimento" label="Data de nascimento">
                    <input
                      id="dataNascimento"
                      type="date"
                      className="mp-input"
                      value={form.dataNascimento}
                      onChange={atualizar('dataNascimento')}
                    />
                  </Campo>

                  <Campo id="celular" label="Celular">
                    <input
                      id="celular"
                      type="tel"
                      className="mp-input"
                      value={form.celular}
                      onChange={atualizar('celular', mascararTelefone)}
                    />
                  </Campo>

                  <Campo id="email" label="E-mail" className="mp-span-2">
                    <div className="mp-input-icone">
                      <input
                        id="email"
                        type="email"
                        className="mp-input"
                        value={form.email}
                        onChange={atualizar('email')}
                      />
                      <i className="bi bi-check-circle mp-icone-ok" aria-hidden="true"></i>
                    </div>
                  </Campo>
                </div>

                <p className="mp-nota mp-nota-card">
                  Para corrigir dados do documento, entre em contato com a
                  recepção.
                </p>
              </section>

              {/* Endereço */}
              <section className="mp-card">
                <CabecalhoCard icone="bi-geo-alt" titulo="Endereço" />

                <div className="mp-pilha">
                  <div className="mp-grid mp-grid-curto">
                    <Campo id="cep" label="CEP">
                      <input
                        id="cep"
                        type="text"
                        inputMode="numeric"
                        className="mp-input"
                        value={form.cep}
                        onChange={atualizar('cep', mascararCep)}
                      />
                    </Campo>

                    <Campo id="logradouro" label="Logradouro">
                      <input
                        id="logradouro"
                        type="text"
                        className="mp-input"
                        value={form.logradouro}
                        onChange={atualizar('logradouro')}
                      />
                    </Campo>
                  </div>

                  <div className="mp-grid mp-grid-curto">
                    <Campo id="numero" label="Número">
                      <input
                        id="numero"
                        type="text"
                        className="mp-input"
                        value={form.numero}
                        onChange={atualizar('numero')}
                      />
                    </Campo>

                    <Campo id="complemento" label="Complemento">
                      <input
                        id="complemento"
                        type="text"
                        className="mp-input"
                        value={form.complemento}
                        onChange={atualizar('complemento')}
                      />
                    </Campo>
                  </div>

                  <div className="mp-grid mp-grid-local">
                    <Campo id="bairro" label="Bairro">
                      <input
                        id="bairro"
                        type="text"
                        className="mp-input"
                        value={form.bairro}
                        onChange={atualizar('bairro')}
                      />
                    </Campo>

                    <Campo id="cidade" label="Cidade">
                      <input
                        id="cidade"
                        type="text"
                        className="mp-input"
                        value={form.cidade}
                        onChange={atualizar('cidade')}
                      />
                    </Campo>

                    <Campo id="estado" label="Estado">
                      <select
                        id="estado"
                        className="mp-input mp-select"
                        value={form.estado}
                        onChange={atualizar('estado')}
                      >
                        {estados.map((uf) => (
                          <option key={uf} value={uf}>
                            {uf}
                          </option>
                        ))}
                      </select>
                    </Campo>
                  </div>
                </div>
              </section>

              {/* Contato de emergência */}
              <section className="mp-card">
                <CabecalhoCard
                  icone="bi-telephone-inbound"
                  titulo="Contato de emergência"
                />

                <div className="mp-grid mp-grid-2">
                  <Campo id="emergenciaNome" label="Nome e vínculo">
                    <input
                      id="emergenciaNome"
                      type="text"
                      className="mp-input"
                      value={form.emergenciaNome}
                      onChange={atualizar('emergenciaNome')}
                    />
                  </Campo>

                  <Campo id="emergenciaTelefone" label="Telefone">
                    <input
                      id="emergenciaTelefone"
                      type="tel"
                      className="mp-input"
                      value={form.emergenciaTelefone}
                      onChange={atualizar('emergenciaTelefone', mascararTelefone)}
                    />
                  </Campo>
                </div>
              </section>

              {/* Ações */}
              <div className="mp-acoes">
                <button
                  type="button"
                  className="mp-btn-descartar"
                  onClick={descartar}
                  disabled={!alterado || salvando}
                >
                  Descartar alterações
                </button>
                <button
                  type="submit"
                  className="mp-btn-salvar"
                  disabled={!alterado || salvando}
                >
                  <i className="bi bi-check2-all" aria-hidden="true"></i>
                  {salvando ? 'Salvando...' : 'Salvar alterações'}
                </button>
              </div>
            </div>
          </div>
        </form>

        <footer className="mp-footer">
          Ambiente demonstrativo · Todos os dados são fictícios. |{' '}
          <a href="#privacidade">Privacidade</a> ·{' '}
          <a href="#acessibilidade">Acessibilidade</a> ·{' '}
          <a href="#ajuda">Ajuda</a>
        </footer>
      </div>
    </Layout>
  );
}