import { useState, useEffect } from 'react';
import Menu from '../components/Menu';
import Cabecalho from '../components/Cabecalho';
import { useClinica } from '../hooks/UseClinica';
import { verificarFeriadoPorData } from '../services/BresiApi';

const VAZIO = {
  pacienteId: '',
  medicoId: '',
  data: '2026-12-01',
  horario: '08:00',
  status: 'Confirmada',
};

export function Agendamentos() {
  const {
    pacientes,
    medicos,
    agendamentos,
    addAgendamento,
    updateAgendamento,
    deleteAgendamento,
  } = useClinica();

  const [form, setForm] = useState(VAZIO);
  const [editId, setEditId] = useState(null);
  const [medicoFiltro, setMedicoFiltro] = useState('');
  const [aviso, setAviso] = useState('');
  const [feriadoTexto, setFeriadoTexto] = useState('');
  const [feriadoAtual, setFeriadoAtual] = useState(null);

  useEffect(() => {
  if (!aviso) return;

  const timer = setTimeout(() => {
    setAviso('');
  }, 4000);

  return () => clearTimeout(timer);
}, [aviso]);

  const filtrados = agendamentos.filter(
    (a) => !medicoFiltro || a.medicoId === medicoFiltro || a.medicoNome === medicoFiltro
  );

  async function handleDataChange(novaData) {
    setForm((prev) => ({ ...prev, data: novaData }));
    setFeriadoTexto('');
    setFeriadoAtual(null);
    if (!novaData) return;

    try {
      const feriado = await verificarFeriadoPorData(novaData);
      if (feriado) {
        setFeriadoAtual(feriado);
        setFeriadoTexto(`Atenção: ${novaData} é feriado (${feriado.name}).`);
      }
    } catch {
      setFeriadoTexto('Não foi possível consultar feriados na BrasilAPI.');
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setAviso('');

    const pac = pacientes.find((p) => p.id === form.pacienteId);
    const med = medicos.find((m) => m.id === form.medicoId);

    if (!pac || !med || !form.data || !form.horario) {
      setAviso('Selecione paciente, médico, data e horário.');
      return;
    }

  const itemConflito = agendamentos.find(
  (a) =>
    String(a.id) !== String(editId) &&
    a.status !== 'Cancelada' &&
    a.data === form.data &&
    (a.horario || '').slice(0, 5) === (form.horario || '').slice(0, 5) &&
    String(a.medicoId) === String(med.id)
);

if (itemConflito) {
  setAviso(
    `Conflito com consulta de ${itemConflito.pacienteNome} em ${itemConflito.data} às ${itemConflito.horario} (${itemConflito.status}).`
  );
  return;
}

    const obsFeriado = feriadoAtual ? ` (Atenção: feriado — ${feriadoAtual.name})` : '';

    const dados = {
      pacienteId: pac.id,
      pacienteNome: pac.nome,
      medicoId: med.id,
      medicoNome: med.nome,
      data: form.data,
      horario: form.horario,
      status: form.status,
    };

    if (editId) {
      updateAgendamento(editId, dados);
      setAviso(`Consulta atualizada.${obsFeriado}`);
    } else {
      addAgendamento(dados);
      setAviso(`Consulta agendada.${obsFeriado}`);
    }

    setForm(VAZIO);
    setEditId(null);
    setFeriadoTexto('');
    setFeriadoAtual(null);
  }

  function handleEditar(item) {
    setEditId(item.id);
    setForm({
      pacienteId: item.pacienteId || '',
      medicoId: item.medicoId || '',
      data: item.data || '2026-12-01',
      horario: item.horario || '08:00',
      status: item.status || 'Confirmada',
    });
  }

  function handleExcluir(item) {
    if (window.confirm(`Excluir consulta de "${item.pacienteNome}"?`)) {
      deleteAgendamento(item.id);
      setAviso('Consulta excluída.');
    }
  }

  return (
    <div className="app-layout">
      <Menu />
      <main className="app-conteudo">
        <Cabecalho titulo="Agendamentos" />
        {aviso && <p className="alert alert-info">{aviso}</p>}
        {feriadoTexto && <p className="alert alert-warning">{feriadoTexto}</p>}

        <form className="panel-card" onSubmit={handleSubmit}>
          <h3>{editId ? 'Editar consulta' : 'Nova consulta'}</h3>
          <select value={form.pacienteId} onChange={(e) => setForm({ ...form, pacienteId: e.target.value })}>
            <option value="">Selecione o paciente</option>
            {pacientes.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>

          <select value={form.medicoId} onChange={(e) => setForm({ ...form, medicoId: e.target.value })}>
            <option value="">Selecione o médico</option>
            {medicos.map((m) => <option key={m.id} value={m.id}>{m.nome}</option>)}
          </select>

          <input type="date" value={form.data} onChange={(e) => handleDataChange(e.target.value)} />
          <input type="time" value={form.horario} onChange={(e) => setForm({ ...form, horario: e.target.value })} />

          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="Confirmada">Confirmada</option>
            <option value="Em espera">Em espera</option>
            <option value="Pendente">Pendente</option>
            <option value="Cancelada">Cancelada</option>
          </select>

          <button type="submit" className="btn btn-primary">{editId ? 'Salvar' : 'Agendar'}</button>
          {editId && (
            <button type="button" className="btn btn-secondary" onClick={() => { setEditId(null); setForm(VAZIO); }}>
              Cancelar
            </button>
          )}
        </form>

        <section className="panel-card">
          <select value={medicoFiltro} onChange={(e) => setMedicoFiltro(e.target.value)}>
            <option value="">Todos os médicos</option>
            {medicos.map((m) => <option key={m.id} value={m.id}>{m.nome}</option>)}
          </select>

          <table className="data-table">
            <thead>
              <tr><th>Horário</th><th>Data</th><th>Paciente</th><th>Médico</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {filtrados.map((item) => (
                <tr key={item.id}>
                  <td>{item.horario}</td>
                  <td>{item.data}</td>
                  <td>{item.pacienteNome}</td>
                  <td>{item.medicoNome}</td>
                  <td>{item.status}</td>
                  <td>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditar(item)}>Editar</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleExcluir(item)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}