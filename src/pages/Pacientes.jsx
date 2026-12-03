import { useState } from 'react';
import Menu from '../components/Menu';
import Cabecalho from '../components/Cabecalho';
import { useClinica } from '../hooks/UseClinica';
import { buscarEnderecoPorCep } from '../services/VCep';

const VAZIO = { nome: '', email: '', telefone: '', cep: '', cidade: '', logradouro: '' };

export function Pacientes() {
 const { pacientes, addPaciente, updatePaciente, deletePaciente } = useClinica();
  const [form, setForm] = useState(VAZIO);
  const [editId, setEditId] = useState(null);
  const [busca, setBusca] = useState('');
  const [cidadeFiltro, setCidadeFiltro] = useState('');
  const [aviso, setAviso] = useState('');
  const [loadingCep, setLoadingCep] = useState(false);

  const cidades = [...new Set(pacientes.map((p) => p.cidade).filter(Boolean))];
  const filtrados = pacientes.filter((p) => {
    const okBusca =
      !busca.trim() ||
      p.nome?.toLowerCase().includes(busca.toLowerCase()) ||
      p.email?.toLowerCase().includes(busca.toLowerCase());
    const okCidade = !cidadeFiltro || p.cidade === cidadeFiltro;
    return okBusca && okCidade;
  });

  async function handleCep() {
    setAviso('');
    setLoadingCep(true);
    try {
      const end = await buscarEnderecoPorCep(form.cep);
      setForm((prev) => ({
        ...prev,
        cep: end.cep || prev.cep,
        cidade: end.cidade || '',
        logradouro: end.logradouro || '',
      }));
      setAviso('Endereço preenchido pelo ViaCEP.');
    } catch (err) {
      setAviso(err.message || 'Erro ao buscar CEP.');
    } finally {
      setLoadingCep(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim() || !form.email.trim() || !form.telefone.trim()) {
      setAviso('Preencha nome, e-mail e telefone.');
      return;
    }
    if (editId) {
      updatePaciente(editId, form);
      setAviso('Paciente atualizado.');
    } else {
      addPaciente(form);
      setAviso('Paciente cadastrado.');
    }
    setForm(VAZIO);
    setEditId(null);
  }

  function handleEditar(p) {
    setEditId(p.id);
    setForm({
      nome: p.nome || '',
      email: p.email || '',
      telefone: p.telefone || '',
      cep: p.cep || '',
      cidade: p.cidade || '',
      logradouro: p.logradouro || '',
    });
  }

  function handleExcluir(p) {
    if (window.confirm(`Excluir "${p.nome}"?`)) {
      deletePaciente(p.id);
      setAviso('Paciente excluído.');
    }
  }

  return (
    <div className="app-layout">
      <Menu />
      <main className="app-conteudo">
        <Cabecalho titulo="Pacientes" subtitulo="Cadastro e consulta de pacientes." />
        {aviso && <p className="alert alert-info">{aviso}</p>}

        <form className="panel-card" onSubmit={handleSubmit}>
          <h3>{editId ? 'Editar paciente' : 'Novo paciente'}</h3>
          <input placeholder="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
          <input placeholder="E-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Telefone" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
          <div>
            <input placeholder="CEP" value={form.cep} onChange={(e) => setForm({ ...form, cep: e.target.value })} />
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleCep} disabled={loadingCep}>
              {loadingCep ? 'Buscando...' : 'Buscar CEP'}
            </button>
          </div>
          <input placeholder="Cidade" value={form.cidade} onChange={(e) => setForm({ ...form, cidade: e.target.value })} />
          <input placeholder="Logradouro" value={form.logradouro} onChange={(e) => setForm({ ...form, logradouro: e.target.value })} />
          <button type="submit" className="btn btn-primary">{editId ? 'Salvar' : 'Cadastrar'}</button>
          {editId && (
            <button type="button" className="btn btn-secondary" onClick={() => { setEditId(null); setForm(VAZIO); }}>
              Cancelar
            </button>
          )}
        </form>

        <section className="panel-card">
          <input placeholder="Buscar paciente..." value={busca} onChange={(e) => setBusca(e.target.value)} />
          <select value={cidadeFiltro} onChange={(e) => setCidadeFiltro(e.target.value)}>
            <option value="">Todas as cidades</option>
            {cidades.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <table className="data-table">
            <thead>
              <tr><th>Nome</th><th>E-mail</th><th>Telefone</th><th>Cidade</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {filtrados.map((p) => (
                <tr key={p.id}>
                  <td>{p.nome}</td>
                  <td>{p.email}</td>
                  <td>{p.telefone}</td>
                  <td>{p.cidade || '—'}</td>
                  <td>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEditar(p)}>Editar</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleExcluir(p)}>Excluir</button>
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