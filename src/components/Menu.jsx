
function Menu({ paginaAtual, onMudarPagina }) {
  const paginas = [
    { id: "inicio", nome: "Dashboard", icone: "▦" },
    { id: "paciente", nome: "Pacientes", icone: "♙" },
    { id: "doutor", nome: "Médicos", icone: "⚕" },
    { id: "consulta", nome: "Agendamentos", icone: "▣" }
  ];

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

        {paginas.map((pagina) => (
          <button
            key={pagina.id}
            className={
              paginaAtual === pagina.id
                ? "menu-item ativo"
                : "menu-item"
            }
            onClick={() => onMudarPagina(pagina.id)}
          >
            <span className="menu-icone">{pagina.icone}</span>
            {pagina.nome}
          </button>
        ))}
      </nav>

      <div className="menu-perfil">
        <div className="perfil-avatar">US</div>

        <div>
          <strong>Usuário</strong>
          <span>Administrador</span>
        </div>
      </div>

    </aside>
  );
}

export default Menu;
