import { useNavigate, useLocation } from 'react-router-dom';
import { useClinica } from '../hooks/UseClinica';

function Menu() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useClinica();

  const itens = [
    { rota: '/', nome: 'Início', icone: '' },
    { rota: '/pacientes', nome: 'Pacientes', icone: '' },
    { rota: '/medicos', nome: 'Médicos', icone: '' },
    { rota: '/agendamentos', nome: 'Agendamentos', icone: '' },
  ];

  const nomeExibido = user?.nome || user?.email || 'Usuário';
  const iniciais = nomeExibido.slice(0, 2).toUpperCase();

  function handleSair() {
    if (logout) logout();
    navigate('/login');
  }

  return (
    <aside className="menu">
      <div className="menu-marca">
        <div className="menu-logo">CS</div>
        <div>
          <h2>Clínica Sul</h2>
          <span>GESTÃO DE CLÍNICA</span>
        </div>
      </div>

      <nav className="menu-navegacao">
        <p className="menu-titulo">MENU PRINCIPAL</p>
        {itens.map((item) => (
          <button
            key={item.rota}
            type="button"
            className={pathname === item.rota ? 'menu-item ativo' : 'menu-item'}
            onClick={() => navigate(item.rota)}
          >
            <span className="menu-icone">{item.icone}</span>
            {item.nome}
          </button>
        ))}
      </nav>

      <div className="menu-perfil">
        <div className="perfil-avatar">{iniciais}</div>
        <div>
          <strong>{nomeExibido}</strong>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleSair}>
            Sair
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Menu;