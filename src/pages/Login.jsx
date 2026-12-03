import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClinica } from '../hooks/UseClinica';
import clinicaSulpng from '../assets/Clinica Sul.png';

export function Login() {
  const { login } = useClinica();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    try {
      login(email.trim(), senha);
      setErro('');
      navigate('/');
    } catch (err) {
      setErro(err.message || 'Erro ao entrar.');
    }
  }

  return (
    <div className="login-split">
      <section className="login-banner">
        <div className="login-banner-centro">
          <h1>
            Gerencie sua clínica.
            <br />
            Simplifique sua rotina.
          </h1>
          <p>Pacientes, médicos e agendamentos organizados em um só lugar.</p>
          
          <div className="login-ilustracao">
            <img src={clinicaSulpng} alt="Ícone Clínica Sul"
             className="login-icone-img" />
            </div>
        </div>

        <small>GESTÃO COM CLAREZA · CONTROLE COM CONFIANÇA</small>
      </section>

      <section className="login-lado-form">
        <form className="login-form-box" onSubmit={handleSubmit}>
          <h2>Bem-vindo de volta</h2>
          <p className="login-sub">Entre com suas credenciais para continuar.</p>

          {erro && <p className="alert alert-error">{erro}</p>}

          <label>
            E-mail
            <input
              type="email"
              placeholder="operador@clinicasul.com.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              placeholder="••••••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </label>

          <button type="submit" className="btn btn-primary login-btn">
            Entrar
          </button>

          <small className="login-rodape">
            Acesso seguro · Autenticação do operador
          </small>
        </form>
      </section>
    </div>
  );
}

export default Login;