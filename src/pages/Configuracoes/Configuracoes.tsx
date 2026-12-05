
import Layout from "@components/Layout";

export default function Configuracoes (){

    return(    
        <Layout title="Configurações">
            <div>
                <h1 className="text-2xl font-extrabold" bg-marinho>Configurações</h1>
                <p>Personalize sua experiência e escolha como quer se conectar com a clínica.</p>
            </div>
            <div>
                <h1>Notificações e lembretes</h1>
                <p>Escolha os avisos que ajudam a organizar seu cuidado.</p>
                <h2>Lembretes por e-mail</h2>
                <p>Confirmações e lembretes dos seus agendamentos.</p>
                <h2>Lembretes por SMS</h2>
                <p>Avisos no celular cadastrado no seu perfil.</p>
                <h2>Mensagens por WhatsApp</h2>
                <p>Autorizar lembretes de atendimento neste canal.</p>
                <h2>Avisos de Resultados</h2>
                <p>Receber um aviso quando um documento for liberado, sem detalhes clínicos na mensagem.</p>
            </div>

            <div>
                <h1>Leitura e Acessibilidade</h1>
                <p>Adapte a interface às suas preferências visuais.</p>

                <div>
                    <span>IDIOMAS</span>

                    <select name="idiomas">
                        <option value="portugues">Português(Brasil)</option>
                        <option value="english">Inglês</option>
                        <option value="espanhol">Español</option>
                        <option value="chines">Chinês</option>
                        <option value="frances">Francês</option>
                        <option value="alemao">Alemão</option>
                        <option value="arabe">Árabe</option>
                        <option value="japones">Japonês</option>
                        <option value="hindi">Hindi</option>
                    </select>
                </div>

                <div>
                    <span>Tamanho do texto</span>
                    <select name="tamanho">
                        <option value="padrao">Padrão</option>
                        <option value="grande">Grande</option>
                        <option value="media">Médio</option>
                        <option value="pequeno">pequeno</option>
                    </select>
                </div>

                <h2>Contraste Ampliado</h2>
                <p>Destacar textos e controles para facilitar a leitura.</p>
                <h2>Reduzir animações</h2>
                <p>Preferir uma navegação com menos movimento.</p>
            </div>

            <div>
                <button>Restaurar Padrão</button>
                <button>Salvar Preferências</button>
            </div>

           

           <div>
                <h2>Segurança da conta</h2>
                <p>Mantenha sua senha pessoal e não compartilhe o acesso ao portal.</p>
                <button>Alterar Senha</button>
                <span>SESSÃO ATUAL</span>
                <p>Chrome - Computador</p>
                <p>São Paulo</p>
                <p><link rel="stylesheet" href="" />Encerrar outras sessões</p>
           </div>

           <div>
                <h2>Privacidade e permissões</h2>
                <p>Saiba como suas informações são usadas e  <br /> gerencie suas autorizações. Os avisos de <br /> atendimento
                     são separados de contéudos <br /> institucionais.</p>
                <p><link rel="stylesheet" href="" />Gerenciar autorizações</p>
                <p><link rel="stylesheet" href="" />Consultar política de privacidade</p>
                <p><link rel="stylesheet" href="" />Solicitar cópia dos meus dados</p>
           </div>

           <div>
                <h2>Gerenciar minha conta</h2>
                <p>Para solicitar o encerramento da conta, fale com a <br /> equipe responsável pelo portal.</p>
                <p><link rel="stylesheet" href="" />Solicitar atendimento.</p>
           </div>
        </Layout>
    );
}