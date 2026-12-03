import Menu from '../components/Menu';
import Cabecalho from '../components/Cabecalho';
import Card from '../components/Card';
import { useClinica } from '../hooks/UseClinica';

export function Inicio() {
  const { user, pacientes, medicos, agendamentos } = useClinica();
  const nome = user?.nome?.split(' ')[0] || 'Operador';
  const pendentes = agendamentos.filter((a) => a.status !== 'Confirmada').length;

  return (
    <div className="app-layout">
      <Menu />
      <main className="app-conteudo">
        <Cabecalho titulo={`Bom dia, ${nome}`} />

        <div className="kpi-grid">
          <Card titulo="Consultas" valor={agendamentos.length} />
          <Card titulo="Pacientes" valor={pacientes.length} />
          <Card titulo="Médicos" valor={medicos.length} />
          <Card titulo="Pendentes" valor={pendentes} />
        </div>

        <section className="panel-card">
          <h2>Próximas consultas</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Paciente</th>
                <th>Médico</th>
                <th>Horário</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {agendamentos.map((item) => (
                <tr key={item.id}>
                  <td>{item.pacienteNome}</td>
                  <td>{item.medicoNome}</td>
                  <td>{item.horario}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}