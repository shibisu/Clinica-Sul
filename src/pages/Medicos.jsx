import { useState } from 'react';
import Menu from '../components/Menu';
import Cabecalho from '../components/Cabecalho';
import { useClinica } from '../hooks/UseClinica';
import { buscarEnderecoPorCep } from '../services/VCep';

const VAZIO = { nome: '', especialidade: '', crm: '', cep: '', cidade: '' };

export function Medicos() {
  const { medicos, addMedico, updateMedico, deleteMedico } = useClinica();
  const [form, setForm] = useState(VAZIO);
  const [editId, setEditId] = useState(null);
  const [busca, setBusca] = useState('');
  const [espFiltro, setEspFiltro] = useState('');
  const [aviso, setAviso] = useState('');
  const [loadingCep, setLoadingCep] = useState(false);

  const especialidades = [...new Set(medicos.map((m) => m.especialidade).filter(Boolean))];
  const filtrados = medicos.filter((m) => {
    const okBusca =
      !busca.trim() ||
      m.nome?.toLowerCase().includes(busca.toLowerCase()) ||
      m.especialidade?.toLowerCase().includes(busca.toLowerCase());
    const okEsp = !espFiltro || m.especialidade === espFiltro;
    return okBusca && okEsp;
  });

  async function handleCep() {
    setAviso('');
    setLoadingCep(true);
    try {
      const end = await buscarEnderecoPorCep(form.cep);
      setForm((prev) => ({ ...prev, cep: end.cep || prev.cep, cidade: end.cidade || '' }));
      setAviso('Cidade preenchida pelo ViaCEP.');
    } catch (err) {
      setAviso(err.message || 'Erro ao buscar CEP.');
    } finally {
      setLoadingCep(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim() || !form.especialidade.trim() || !form.crm.trim()) {
      setAviso('Preencha nome, especialidade e CRM.');
      return;
    }
    if (editId) {
      updateMedico(editId, form);
      setAviso('Médico atualizado.');
    } else {
      addMedico(form);
      setAviso('Médico cadastrado.');
    }
    setForm(VAZIO);
    setEditId(null);
  }

  function handleEditar(m) {
    setEditId(m.id);
    setForm({
      nome: m.nome || '',
      especialidade: m.especialidade || '',
      crm: m.crm || '',
      cep: m.cep || '',
      cidade: m.cidade || '',
    });
  }

  function handleExcluir(m) {
    if (window.confirm(`Excluir "${m.nome}"?`)) {
      deleteMedico(m.id);
      setAviso('Médico excluído.');
    }
  }

  return (
    <div className="app-layout">
      <Menu />
      <main className="app-conteudo">
        <Cabecalho titulo="Médicos" subtitulo="Profissionais e especialidades." />
        {aviso && <p className="alert alert-info">{aviso}</p>}

        <form className="panel-card" onSubmit={handleSubmit}>
          <h3>{editId ? 'Editar médico' : 'Novo médico'}</h3>
          <input placeholder="Nome do médico" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
          <input placeholder="Especialidade" value={form.especialidade} onChange={(e) => setForm({ ...form, especialidade: e.target.value })} />
          <input placeholder="CRM" value={form.crm} onChange={(e) => setForm({ ...form, crm: e.target.value })} />
          <div>
            <input placeholder="CEP" value={form.cep} onChange={(e) => setForm({ ...form, cep: e.target.value })} />
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleCep} disabled={loadingCep}>
              {loadingCep ? 'Buscando...' : 'Buscar CEP'}
            </button>
          </div>
          <input placeholder="Cidade" value={form.cidade} onChange={(e) => setForm({ ...form, cidade: e.target.value })} />
          <button type="submit" className="btn btn-primary">{editId ? 'Salvar' : 'Cadastrar'}</button>
          {editId && (
            <button type="button" className="btn btn-secondary" onClick={() => { setEditId(null); setForm(VAZIO); }}>
              Cancelar
            </button>
          )}
        </form>

        <section className="panel-card">
          <input placeholder="Buscar médico..." value={busca} onChange={(e) => setBusca(e.target.value)} />
          <select value={espFiltro} onChange={(e) => setEspFiltro(e.target.value)}>
            <option value="">Todas especialidades</option>
            {especialidades.map((e) => <option key={e} value={e}>{e}</option>)}
          </select>

          <table className="data-table">
            <thead>
              <tr><th>Médico</th><th>Especialidade</th><th>CRM</th><th>Cidade</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {filtrados.map((m) => (
                <tr key={m.id}>
                  <td>{m.nome}</td>
                  <td>{m.especialidade}</td>
                  <td>{m.crm}</td>
                  <td>{m.cidade || '—'}</td>
                  <td>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditar(m)}>Editar</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleExcluir(m)}>Excluir</button>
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