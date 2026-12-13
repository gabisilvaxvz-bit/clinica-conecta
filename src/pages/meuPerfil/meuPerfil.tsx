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
  children: ReactNode;
}

function Campo({ id, label, children }: CampoProps) {
  return (
    <div className="mp-campo">
      <label htmlFor={id} className="mp-label">
        {label}
      </label>
      {children}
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
      <div className="mp-page">
        <header className="mp-header">
          <h1 className="mp-title">Meu perfil</h1>
          <p className="mp-subtitle">
            Mantenha seus dados atualizados para facilitar o contato e o
            atendimento.
          </p>
        </header>

        <form onSubmit={salvar} noValidate>
          <div className="row g-4">
            {/* Coluna da esquerda */}
            <div className="col-12 col-lg-4 col-xl-3">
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

                <button type="button" className="btn mp-btn-foto">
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
            </div>

            {/* Coluna da direita */}
            <div className="col-12 col-lg-8 col-xl-9">
              {/* Dados pessoais */}
              <section className="mp-card">
                <div className="mp-card-cabecalho">
                  <span className="mp-card-icone">
                    <i className="bi bi-person" aria-hidden="true"></i>
                  </span>
                  <h2 className="mp-card-titulo">Dados pessoais</h2>
                </div>

                <div className="row g-3">
                  <div className="col-12">
                    <Campo id="nomeCompleto" label="Nome completo">
                      <input
                        id="nomeCompleto"
                        type="text"
                        className="form-control mp-input"
                        value={form.nomeCompleto}
                        onChange={atualizar('nomeCompleto')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-6">
                    <Campo id="nomeSocial" label="Nome social (opcional)">
                      <input
                        id="nomeSocial"
                        type="text"
                        className="form-control mp-input"
                        placeholder="Não informado"
                        value={form.nomeSocial}
                        onChange={atualizar('nomeSocial')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-6">
                    <Campo id="cpf" label="CPF">
                      <div className="mp-input-icone">
                        <input
                          id="cpf"
                          type="text"
                          className="form-control mp-input"
                          value={cpfMascarado}
                          readOnly
                        />
                        <i className="bi bi-lock" aria-hidden="true"></i>
                      </div>
                    </Campo>
                  </div>

                  <div className="col-12 col-md-6">
                    <Campo id="dataNascimento" label="Data de nascimento">
                      <input
                        id="dataNascimento"
                        type="date"
                        className="form-control mp-input"
                        value={form.dataNascimento}
                        onChange={atualizar('dataNascimento')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-6">
                    <Campo id="celular" label="Celular">
                      <input
                        id="celular"
                        type="tel"
                        className="form-control mp-input"
                        value={form.celular}
                        onChange={atualizar('celular', mascararTelefone)}
                      />
                    </Campo>
                  </div>

                  <div className="col-12">
                    <Campo id="email" label="E-mail">
                      <div className="mp-input-icone">
                        <input
                          id="email"
                          type="email"
                          className="form-control mp-input"
                          value={form.email}
                          onChange={atualizar('email')}
                        />
                        <i
                          className="bi bi-check-circle mp-icone-ok"
                          aria-hidden="true"
                        ></i>
                      </div>
                    </Campo>
                  </div>
                </div>

                <p className="mp-nota mp-nota-card">
                  Para corrigir dados do documento, entre em contato com a
                  recepção.
                </p>
              </section>

              {/* Endereço */}
              <section className="mp-card">
                <div className="mp-card-cabecalho">
                  <span className="mp-card-icone">
                    <i className="bi bi-geo-alt" aria-hidden="true"></i>
                  </span>
                  <h2 className="mp-card-titulo">Endereço</h2>
                </div>

                <div className="row g-3">
                  <div className="col-12 col-md-3">
                    <Campo id="cep" label="CEP">
                      <input
                        id="cep"
                        type="text"
                        inputMode="numeric"
                        className="form-control mp-input"
                        value={form.cep}
                        onChange={atualizar('cep', mascararCep)}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-9">
                    <Campo id="logradouro" label="Logradouro">
                      <input
                        id="logradouro"
                        type="text"
                        className="form-control mp-input"
                        value={form.logradouro}
                        onChange={atualizar('logradouro')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-3">
                    <Campo id="numero" label="Número">
                      <input
                        id="numero"
                        type="text"
                        className="form-control mp-input"
                        value={form.numero}
                        onChange={atualizar('numero')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-9">
                    <Campo id="complemento" label="Complemento">
                      <input
                        id="complemento"
                        type="text"
                        className="form-control mp-input"
                        value={form.complemento}
                        onChange={atualizar('complemento')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-5">
                    <Campo id="bairro" label="Bairro">
                      <input
                        id="bairro"
                        type="text"
                        className="form-control mp-input"
                        value={form.bairro}
                        onChange={atualizar('bairro')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-5">
                    <Campo id="cidade" label="Cidade">
                      <input
                        id="cidade"
                        type="text"
                        className="form-control mp-input"
                        value={form.cidade}
                        onChange={atualizar('cidade')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-2">
                    <Campo id="estado" label="Estado">
                      <select
                        id="estado"
                        className="form-select mp-input"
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
                <div className="mp-card-cabecalho">
                  <span className="mp-card-icone">
                    <i className="bi bi-telephone-inbound" aria-hidden="true"></i>
                  </span>
                  <h2 className="mp-card-titulo">Contato de emergência</h2>
                </div>

                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <Campo id="emergenciaNome" label="Nome e vínculo">
                      <input
                        id="emergenciaNome"
                        type="text"
                        className="form-control mp-input"
                        value={form.emergenciaNome}
                        onChange={atualizar('emergenciaNome')}
                      />
                    </Campo>
                  </div>

                  <div className="col-12 col-md-6">
                    <Campo id="emergenciaTelefone" label="Telefone">
                      <input
                        id="emergenciaTelefone"
                        type="tel"
                        className="form-control mp-input"
                        value={form.emergenciaTelefone}
                        onChange={atualizar('emergenciaTelefone', mascararTelefone)}
                      />
                    </Campo>
                  </div>
                </div>
              </section>

              {/* Ações */}
              <div className="mp-acoes">
                <button
                  type="button"
                  className="btn mp-btn-descartar"
                  onClick={descartar}
                  disabled={!alterado || salvando}
                >
                  Descartar alterações
                </button>
                <button
                  type="submit"
                  className="btn mp-btn-salvar"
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