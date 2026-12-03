import { useState } from 'react'
import './App.css'
import Menu from './components/Menu'
import Cabecalho from './components/Cabecalho'
import Inicio from './pages/Inicio'
import Pacientes from './pages/Pacientes'
import Medicos from './pages/Medicos'
import Agendamentos from './pages/Agendamentos'

function App() {
  const [paginaAtual, setPaginaAtual] = useState("inicio")

  

   function renderizarPagina() {

       if (paginaAtual === "inicio") {
        return <Inicio onMudarPagina={setPaginaAtual} />
    }

        if (paginaAtual === "paciente") {
            return <Pacientes />
        }

        if (paginaAtual === "doutor") {
            return <Medicos />
        }

        if (paginaAtual === "consulta") {
            return <Agendamentos />
        }
    }

    return (
        <>
            <Menu
              paginaAtual={paginaAtual}
              onMudarPagina={setPaginaAtual}/>
              
             <Cabecalho titulo="Clínica Sul" />

            <main>
                {renderizarPagina()}
            </main>
        </>
    )
}

export default App
