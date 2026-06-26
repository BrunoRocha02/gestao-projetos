## 🏗️ Arquitetura da Aplicação

A aplicação foi desenvolvida em Angular seguindo uma separação simples de responsabilidades:

### Componentes
O componente Dashboard é responsável pela interface do utilizador, incluindo a criação, remoção e gestão de projetos e tarefas.

### Services
Foi criado um ProjectService responsável pela gestão de estado da aplicação e pela persistência dos dados através do localStorage, simulando uma API REST.

### Modelos
Foram utilizados modelos (Project e Task) para definir a estrutura dos dados utilizados na aplicação.

### Decisão de design
A lógica de armazenamento foi separada do componente principal para manter o código mais organizado, reutilizável e fácil de manter.


## Como executar o projeto:

### Instalação:

npm install.

### Iniciar o servidor:

ng serve

### Abrir no browser:

http://localhost:4200

