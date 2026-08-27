# TaskFlow

Gerenciador de tarefas Full Stack construído com ASP.NET Core e Angular.

## Funcionalidades

- Criar, listar, editar e excluir tarefas
- Definir prioridade e prazo
- Alterar status entre pendente, em andamento e concluída
- Filtrar tarefas por status
- Validação de dados e documentação Swagger

## Tecnologias

- .NET 8, ASP.NET Core Web API e Entity Framework Core InMemory
- Angular 18 com componentes standalone
- Swagger/OpenAPI

## Executar

```bash
cd backend
dotnet restore
dotnet run
```

Em outro terminal:

```bash
cd frontend
npm install
npm start
```

API: `http://localhost:5001` | Frontend: `http://localhost:4200`

