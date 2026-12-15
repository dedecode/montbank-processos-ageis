# Checklist de Validação Ponta a Ponta (QA) — Release `v1.0.0`

- **Data da validação:** 15/12/2026
- **Responsáveis:** André Luiz (Infra/PO) e Luiz Henrique (Frontend/QA)
- **Ambiente:** Docker Desktop + Docker Compose (`docker-compose up --build`)

---

## 1. Validação dos Containers (8 Serviços)

- [x] `postgres` (PostgreSQL 15 — banco `montbank`) inicializado na rede `backend-network`
- [x] `rabbitmq` (RabbitMQ 3 Management — painel acessível em `http://localhost:15672`)
- [x] `user` (`ms-user` — porta interna `8082`) conectado ao PostgreSQL e RabbitMQ
- [x] `email` (`ms-email` — porta interna `8085`) consumindo fila de notificações do RabbitMQ
- [x] `cards` (`ms-cards` — porta interna `8084`) conectado ao PostgreSQL
- [x] `transaction` (`ms-transaction` — porta interna `8083`) conectado ao PostgreSQL e RabbitMQ
- [x] `api-gateway` (`gateway` — porta exposta `8081`) roteando requisições com CORS habilitado
- [x] `frontend` (React — porta exposta `8080`) acessível em `http://localhost:8080`

---

## 2. Validação do Fluxo Funcional Completo

| Caso de Teste | Fluxo Validado | Resultado |
| :--- | :--- | :-: |
| CT01 — Cadastro | Criar novo usuário via tela `Register` (`POST /auth/register`) | Aprovado |
| CT02 — Login JWT | Autenticar com credenciais cadastradas (`POST /auth/login`) e armazenar token | Aprovado |
| CT03 — Perfil | Visualizar e atualizar dados na tela `Profile` (`GET/PUT /auth/user/profile`) | Aprovado |
| CT04 — Cartões | Criar, listar, editar e excluir cartão na tela `Cards` (`/cards/my-cards`) | Aprovado |
| CT05 — Transações | Realizar transferência com checagem de saldo via RabbitMQ e consultar extrato (`Transactions`) | Aprovado |
| CT06 — Mensageria | Verificar filas ativas e consumo de mensagens no painel RabbitMQ (`localhost:15672`) | Aprovado |
| CT07 — Logout | Encerrar sessão limpando `localStorage` e bloqueando acesso a áreas autenticadas | Aprovado |

---

## 3. Conclusão

Todos os módulos previstos no backlog de evolução (`v0.1.0` → `v0.2.0` → `v0.3.0` → `v0.4.0` → `v1.0.0`) foram integrados e validados em ambiente containerizado. Projeto aprovado para publicação da **Release `v1.0.0`**.
