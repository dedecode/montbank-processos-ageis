# MontBank — Sistema Bancário Digital em Microsserviços

Sistema bancário digital desenvolvido em arquitetura de **microsserviços orientada a eventos**, permitindo cadastro e autenticação segura com JWT, gerenciamento de perfil, criação e manutenção de cartões, realização de transações financeiras com validação assíncrona de saldo via RabbitMQ e notificações por e-mail.

Este repositório evidencia a conclusão e evolução do **MontBank** — partindo de um **MVP base incompleto (`v0.1.0`)** até a **Release `v1.0.0`** — utilizando metodologia ágil (**Scrum adaptado com Micro-Sprints diárias**, **Trunk-Based Development com Releases por Sprint** e **Desenvolvimento Assistido por IA**).

---

## Equipe e Papéis

| Integrante | Papel Ágil & Técnico | Responsabilidades |
| :--- | :--- | :--- |
| **André Luiz** | Product Owner (PO), Infra & Backend | Baseline `v0.1.0`, `ms-email`, `api-gateway`, arquitetura, QA Docker e gestão de todas as Releases (`v0.1.0` → `v1.0.0`). |
| **Dhiego Monteiro** | Scrum Master & Backend | Acompanhamento das Sprints, requisitos, `ms-cards`, `ms-transaction` e atas das cerimônias ágeis. |
| **Luiz Henrique** | Frontend, QA & Documentação | Telas `Profile`, `Cards`, `Transactions`, consolidação do `App.js`, `README.md` e Relatório Final em PDF. |

---

## Tecnologias Utilizadas

### Backend (Microsserviços)
- Java & Spring Boot (`ms-user`, `ms-email`, `ms-cards`, `ms-transaction`, `api-gateway`)
- Spring Data JPA / PostgreSQL 15
- RabbitMQ 3 (Mensageria Assíncrona)
- Autenticação via JWT (`TokenFilter`)

### Frontend
- React 19 + React Router 7
- JavaScript, HTML5 e CSS3
- `jwt-decode`

### Infraestrutura & Gestão Ágil
- Docker & Docker Compose (8 containers integrados)
- GitHub com Releases Versionadas por Sprint (`v0.1.0` → `v1.0.0`) e Documentação Ágil em `/docs`

---

## Evidências Ágeis e Documentação

- **Acompanhamento Ágil (Releases por Sprint):** [Releases (`v0.1.0` → `v1.0.0`)](https://github.com/dedecode/montbank-processos-ageis/releases) | [Histórico de Commits](https://github.com/dedecode/montbank-processos-ageis/commits/main)
- **Relatório Final da Disciplina:** [Relatorio - Processos Ageis.pdf](./Relatorio%20-%20Processos%20Ageis.pdf)
- **Requisitos e Diagnóstico do MVP:** [docs/requisitos.md](./docs/requisitos.md)
- **Arquitetura e Modelagem do Banco (Mermaid):** [docs/arquitetura.md](./docs/arquitetura.md)
- **Cerimônias Ágeis e Governança de IA:** [docs/cerimonias.md](./docs/cerimonias.md)
- **Checklist de QA Docker:** [docs/checklist-qa.md](./docs/checklist-qa.md)

---

## Desenvolvimento por Sprints

### Sprint 0 — Discovery e Diagnóstico do MVP
📅 `07/12/2026 → 11/12/2026`
- Auditoria do MVP base incompleto (`v0.1.0`), mapeamento dos módulos pendentes e definição do Product Backlog.

### Sprint 1 — Baseline `v0.1.0`, Notificações e Perfil
📅 `12/12/2026`
- Publicação do Baseline `v0.1.0` (`postgres`, `RabbitMQ`, `ms-user`, frontend inicial de autenticação) e criação de `docs/requisitos.md`.
- Integração do microsserviço `ms-email` via RabbitMQ, entrega da tela `Profile.js` e publicação da **Release `v0.2.0`**.

### Sprint 2 — Módulo de Cartões e API Gateway
📅 `13/12/2026`
- Implementação do microsserviço `ms-cards` (`TB_CARDS`) com proteção JWT.
- Implementação da tela `Cards.js` no frontend.
- Configuração do `api-gateway` (porta `8081` + CORS), documentação da arquitetura em `docs/arquitetura.md` e publicação da **Release `v0.3.0`**.

### Sprint 3 — Transações Financeiras e Integração Completa
📅 `14/12/2026`
- Implementação do microsserviço `ms-transaction` (`TB_TRANSACTIONS`) com checagem assíncrona de saldo via RabbitMQ.
- Consolidação do `docker-compose.yaml` completo (8 containers) e da tela `Transactions.js` + `App.js` final.
- Registro das atas de cerimônias, retrospectivas e governança de IA em `docs/cerimonias.md` e publicação da **Release `v0.4.0`**.

### Sprint 4 — QA Docker, Documentação Final e Release `v1.0.0`
📅 `15/12/2026`
- Validação ponta a ponta de todos os containers (`docs/checklist-qa.md`).
- Finalização do `README.md`, geração do `Relatorio - Processos Ageis.pdf` e publicação da **Release `v1.0.0`**.

---

## Como Executar o Projeto

### 1. Requisitos
- **Docker Desktop** (com Docker Compose)
- **Git**

### 2. Clonar e Subir os Containers

```bash
git clone https://github.com/dedecode/montbank-processos-ageis.git
cd montbank-processos-ageis
docker-compose up --build -d
```

### 3. Acessos Locais
- **Frontend (MontBank):** `http://localhost:8080`
- **API Gateway:** `http://localhost:8081`
- **Painel RabbitMQ:** `http://localhost:15672` *(usuário/senha padrão: `guest` / `guest`)*
