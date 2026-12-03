Clínica Sul

Sistema web para organização e gerenciamento de clínicas, centralizando o controle de pacientes, médicos e agendamentos em um único ambiente. projeto feito no 
Front-end  - Faculdade SENAC Criciúma/SC.

Equipe

Igor Eugênio G

Daniel Alexandre da Silva Damasceno

Paulo Castro

Brendom Oliveira

Sobre o Projeto

O Clínica Sul foi desenvolvido para substituir controles manuais e ferramentas isoladas por uma interface web unificada, prática e responsiva, permitindo que a equipe administrativa acompanhe cadastros e consultas em tempo real.

Principais Funcionalidades

Autenticação e Controle de Acesso:

Tela de login com validação de credenciais do administrador.

Proteção de rotas internas com PrivateRoute e persistência de sessão no navegador.

Dashboard Inicial (Início):

Visão geral e acompanhamento rápido dos indicadores de pacientes, médicos e agendamentos.

Gestão de Pacientes (Pacientes):

Cadastro, edição, exclusão e busca/filtragem de registros.

Consulta automática de endereço por CEP integrada à API ViaCEP via Axios.

Gestão de Médicos (Médicos):

Cadastro, edição, exclusão e busca/filtragem de profissionais e especialidades.

Gestão de Agendamentos (Agendamentos):

Criação, edição, exclusão e filtro de consultas por médico.

Prevenção de conflito de horário para o mesmo médico na mesma data e hora.

Consulta de feriados nacionais integrada à BrasilAPI via Axios, exibindo aviso informativo sem bloquear a operação clínica.

Persistência de Dados:

Armazenamento automático em localStorage com carga inicial de dados mockados (D_Pacientes, D_Medicos, D_Agendamentos).

Tecnologias Utilizadas

React — Construção da interface e componentização.

JavaScript (ES6+) — Lógica de negócio, validações e manipulação de estado.

Vite — Ambiente de desenvolvimento e empacotamento (build).

React Router — Navegação SPA (BrowserRouter) e controle de rotas privadas (PrivateRoute).

Axios — Consumo de APIs REST externas (ViaCEP e BrasilAPI).

CSS3 — Estilização unificada em identidade azul-petróleo (#0f2d4a) e ícones próprios em SVG/imagem, sem bibliotecas externas de ícones.

Estrutura de Pastas

src/
├── assets/          # Imagens e recursos visuais da aplicação
├── components/      # Componentes reutilizáveis (Menu, Cabecalho, etc.)
├── contexts/        # Context API global (ClinicaContext / ClinicProvider)
├── hooks/           # Hook customizado (UseClinica)
├── interfaces/      # Dados iniciais mockados (Dados.js)
├── pages/           # Páginas (Login, Inicio, Pacientes, Medicos, Agendamentos)
├── routes/          # Configuração de rotas e proteção (PrivateRoute)
├── services/        # Integrações com Storage, ViaCEP e BrasilAPI
├── App.jsx          # Definição principal das rotas e provedores
└── main.jsx         # Ponto de entrada da aplicação React


Como Executar o Projeto

Pré-requisitos

Node.js (versão 18 ou superior recomendada)

npm (ou gerenciador de pacotes equivalente)

Passo a passo

Clone o repositório:

git clone <URL_DO_REPOSITORIO>


Acesse a pasta do projeto:

cd ClinicSul


Instale as dependências:

npm install


Inicie o servidor de desenvolvimento:

npm run dev


Acesse no navegador o endereço exibido no terminal (geralmente http://localhost:5173).

Build de Produção

Para gerar os arquivos otimizados para publicação:

npm run build


Acesso ao Sistema

Para acessar o sistema em ambiente de testes, informe o e-mail e a senha de administrador configurados na aplicação.

Na tela inicial (/login), preencha os campos E-mail e Senha com as credenciais cadastradas no arquivo src/contexts/ClinicaContext.jsx (constantes ADM_EMAIL e ADM_SENHA).

Clique em Entrar para validar o acesso e liberar a navegação nas rotas internas (/inicio, /pacientes, /medicos e /agendamentos).

Para encerrar a sessão, utilize o botão Sair no menu lateral.

Integrações Externas (APIs)

ViaCEP (https://viacep.com.br): Preenchimento de logradouro, bairro, cidade e UF a partir do CEP informado no cadastro de pacientes.

BrasilAPI (https://brasilapi.com.br): Verificação de feriados nacionais na data selecionada para agendamento, alertando o operador durante a marcação da consulta.
