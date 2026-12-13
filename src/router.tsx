import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home/home";
import FilaOnline from "./pages/FilaOnline/filaOnline";
import MeuPerfil from "@pages/meuPerfil/meuPerfil";
import AgendarConsulta1 from "@pages/AgendarConsultas/AgendarConsulta1";
import AgendarExames1 from "@pages/AgendarExames/AgendarExames1"; 
import AgendarExames2 from "@pages/AgendarExames/AgendarExames2";
import MeusEncaminhamentos from "@pages/MeusEncaminhamentos/meusEncaminhamentos";
import MeusAgendamentos from "@pages/MeusAgendamentos/meusAgendamentos";
import ResultadoExames from "@pages/ResultadoExames/resultadoExames";
import Configuracoes from "@pages/Configuracoes/Configuracoes";
import ProfissionalHome from "@pages/Profissional/ParteDoProfissional/home";
import ProfissionalExames from "@pages/Profissional/P_Exames/P_Exames";
import MinhaAgenda1 from "@pages/Profissional/MinhaAgenda/MinhaAgenda1";
import P_ResultadoExames1 from "@pages/Profissional/P_ResultadoExames/P_ResultadoExames1";
import MeusAtendimentos1 from "@pages/Profissional/MeusAtendimentos/MeusAtendimentos1";
import P_MeusEncaminhamentos1 from "@pages/Profissional/P_MeusEncaminhamentos/P_MeusEncaminhamentos1";
import P_FilaOnline1 from "@pages/Profissional/P_FilaOnline/P_FilaOnline1";





export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/fila-online" element={<FilaOnline />} />

        <Route path="/meu-perfil" element={<MeuPerfil />} />

        <Route path="/agendar-consulta1" element={<AgendarConsulta1 />} />
        <Route path="/agendar-exames1" element={<AgendarExames1 />} />
        <Route path="/agendar-exames2" element={<AgendarExames2 />} />
        <Route path="/meus-encaminhamentos" element={<MeusEncaminhamentos />} />
        <Route path="/resultados-exames" element={<ResultadoExames />} />
        <Route path="configuracoes" element={<Configuracoes/>}/>
        <Route path= "meus-agendamentos" element={<MeusAgendamentos/>}/>
        <Route path="/profissional" element={<ProfissionalHome />} />
        <Route path="/profissional/exames" element={<ProfissionalExames />} />
        <Route path="/profissional/resultados" element={<P_ResultadoExames1 />} />
        <Route path="/profissional/agenda" element={<MinhaAgenda1 />} />
        <Route path="/profissional/atendimentos" element={<MeusAtendimentos1 />} />
        <Route path="/profissional/encaminhamentos" element={<P_MeusEncaminhamentos1 />} />
        <Route path="/profissional/fila-online" element={<P_FilaOnline1 />} />
        <Route path="/meu-perfil" element={<MeuPerfil />} />

      </Routes>
    </BrowserRouter>
  );
}
