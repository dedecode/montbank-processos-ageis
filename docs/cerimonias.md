# Cerimônias Ágeis e Governança de IA — MontBank

## 1. Estratégia Metodológica: Scrumban com Micro-Sprints + IA Assistida

Diante do prazo da disciplina (**07/12/2026 → 15/12/2026**) e do ponto de partida em um **MVP incompleto (`v0.1.0`)**, a equipe adotou:
- **Sprint 0 (07/12 → 11/12):** Discovery, auditoria do MVP, modelagem e definição do Backlog.
- **Sprints 1 a 4 (12/12 → 15/12):** Micro-Sprints diárias em **Trunk-Based Development** com **Releases versionadas por Sprint (`v0.1.0` → `v0.2.0` → `v0.3.0` → `v0.4.0` → `v1.0.0`)**, commits incrementais organizados por entrega e documentação das cerimônias em `/docs`.
- **AI-Assisted Engineering (Uso Ético de IA):** Ferramentas de IA foram utilizadas como copiloto para acelerar análise de dependências, geração de documentação técnica/diagramas, revisão de configurações Docker e conferência de contratos de API, com validação humana pela equipe a cada Release publicada.

---

## 2. Registro das Cerimônias por Sprint

### Sprint 0 — Discovery & Planejamento (07/12/2026 → 11/12/2026)
- **Participantes:** André Luiz (PO), Dhiego Monteiro (Scrum Master), Luiz Henrique (Frontend/QA).
- **Decisões:**
  - Adotar o MontBank como projeto da disciplina, partindo do baseline `v0.1.0` (`postgres`, `RabbitMQ`, `ms-user`, frontend auth).
  - Dividir os módulos faltantes em 12 entregas incrementais distribuídas igualmente entre os 3 integrantes (4 commits cada).
  - Definir fluxo simples e direto na `main` com publicação de uma Release ao final de cada Sprint sob responsabilidade do PO (André Luiz).

### Sprint 1 — Sábado, 12/12/2026 (Baseline, Notificações & Perfil)
- **Daily / Planning (18h00):** André Luiz publicou o Baseline `v0.1.0`; Dhiego Monteiro consolidou o documento de requisitos (`docs/requisitos.md`) e o acompanhamento das entregas da Sprint 1.
- **Review:** Entregues Commit `#0` (Baseline `v0.1.0`), `#1` (`docs/requisitos.md`), `#2` (`ms-email`), `#3` (`Profile.js`) e publicada a **Release `v0.2.0`**.
- **Retrospectiva:**
  - *O que funcionou:* Fluxo direto na `main` com entregas organizadas em sequência deu velocidade sem atrito.
  - *Dificuldade:* Definir o corte exato do `App.js` e `docker-compose.yaml` iniciais para manter o projeto funcional desde o Baseline `v0.1.0`.
  - *Ação de melhoria:* Sempre rodar `git pull` na `main` e avisar no grupo após cada push.

### Sprint 2 — Domingo, 13/12/2026 (Módulo de Cartões & API Gateway)
- **Daily (10h00):** Alinhamento da ordem de push (`ms-cards` antes do `api-gateway`) para evitar conflito no `docker-compose.yaml`.
- **Review:** Entregues Commit `#4` (`ms-cards`), `#5` (`Cards.js`), `#6` (`api-gateway` + `docs/arquitetura.md`) e publicada a **Release `v0.3.0`**.
- **Retrospectiva:**
  - *O que funcionou:* Notas da Release `v0.3.0` e diagramas Mermaid renderizando direto no GitHub deixaram a evolução muito clara.
  - *Dificuldade:* Conferência das regras de CORS no `GatewayCorsConfig` e validação de tokens JWT entre serviços.
  - *Ação de melhoria:* Antecipar a validação completa dos 8 containers assim que `ms-transaction` for mergeado.

### Sprint 3 — Segunda, 14/12/2026 (Transações & Integração Completa)
- **Daily (10h00):** Foco em concluir o último microsserviço (`ms-transaction`) e a última tela (`Transactions.js` + `App.js` final).
- **Review:** Entregues Commit `#7` (`ms-transaction` + `docker-compose.yaml` completo), `#8` (`Transactions.js` + `App.js` final), `#9` (`docs/cerimonias.md`) e publicada a **Release `v0.4.0`**.
- **Retrospectiva:**
  - *O que funcionou:* O uso de IA acelerou a documentação e a conferência de payloads/DTOs, permitindo manter o ritmo diário sem atrasos.
  - *Dificuldade:* Depurar a comunicação assíncrona de validação de saldo via RabbitMQ entre `ms-transaction` e `ms-user`.
  - *Ação de melhoria:* Dedicar a Sprint 4 exclusivamente a testes ponta a ponta no Docker, prints, `README.md`, Relatório PDF e Release `v1.0.0`.
