# Documento de Requisitos — MontBank

## 1. Visão Geral e Diagnóstico do MVP Base (`v0.1.0`)

O **MontBank** é um sistema bancário digital desenvolvido em arquitetura de microsserviços orientada a eventos. Na etapa inicial de Discovery (Sprint 0 — 07/12 a 11/12/2026), a equipe auditou o MVP base incompleto (`v0.1.0`) e mapeou o que já estava disponível versus os módulos pendentes para a entrega completa (`v1.0.0`):

| Módulo / Componente | Estado no MVP (`v0.1.0`) | Sprint de Entrega |
| :--- | :--- | :--- |
| PostgreSQL 15 + RabbitMQ 3 + Docker base | Implementado | Baseline `v0.1.0` |
| `ms-user` (Cadastro, Login JWT, Perfil API) | Implementado | Baseline `v0.1.0` |
| Frontend base (`HomePage`, `Login`, `Register`) | Implementado | Baseline `v0.1.0` |
| `ms-email` (Notificações assíncronas RabbitMQ) | **Pendente** | Sprint 1 (12/12) |
| Frontend `Profile.js` (Gestão de Perfil) | **Pendente** | Sprint 1 (12/12) |
| `ms-cards` (Gestão de Cartões — `TB_CARDS`) | **Pendente** | Sprint 2 (13/12) |
| Frontend `Cards.js` (Tela de Cartões) | **Pendente** | Sprint 2 (13/12) |
| `api-gateway` (Roteamento centralizado + CORS) | **Pendente** | Sprint 2 (13/12) |
| `ms-transaction` (Transações + validação de saldo) | **Pendente** | Sprint 3 (14/12) |
| Frontend `Transactions.js` + `App.js` completo | **Pendente** | Sprint 3 (14/12) |
| QA ponta a ponta Docker + Documentação final | **Pendente** | Sprint 4 (15/12) |

---

## 2. Requisitos Funcionais (RF)

- **RF01 — Cadastro de Usuário:** O sistema deve permitir o cadastro de novos clientes informando nome, CPF único, e-mail único e senha (`ms-user` → `POST /auth/register`).
- **RF02 — Autenticação com JWT:** O sistema deve autenticar usuários via e-mail e senha retornando um token JWT válido (`POST /auth/login`).
- **RF03 — Gerenciamento de Perfil:** O usuário autenticado deve poder visualizar, atualizar e excluir os dados da própria conta (`GET/PUT/DELETE /auth/user/profile`) pela tela `Profile.js`.
- **RF04 — Notificações Assíncronas por E-mail:** O sistema deve publicar eventos no RabbitMQ para envio assíncrono de e-mails através do `ms-email`.
- **RF05 — Gerenciamento de Cartões:** O usuário autenticado deve poder listar, criar, editar e excluir cartões vinculados à sua conta (`ms-cards` → `/cards/my-cards`) pela tela `Cards.js`.
- **RF06 — Envio de Transações Financeiras:** O usuário autenticado deve poder enviar valores para outro destinatário (`ms-transaction` → `POST /transactions/history/new`) com verificação e atualização assíncrona de saldo junto ao `ms-user` via RabbitMQ.
- **RF07 — Histórico de Transações:** O usuário autenticado deve poder consultar seu histórico de transações, editar o título de uma transação e remover registros do histórico (`GET/PUT/DELETE /transactions/history`).
- **RF08 — Roteamento Centralizado:** Todas as requisições do frontend devem ser roteadas por um ponto único de entrada (`api-gateway` na porta `8081`).

---

## 3. Requisitos Não Funcionais (RNF)

- **RNF01 — Arquitetura de Microsserviços:** Os domínios de usuários, cartões, transações, e-mails e gateway devem operar como serviços independentes em Java / Spring Boot.
- **RNF02 — Segurança:** Rotas protegidas devem exigir validação de token JWT via `TokenFilter` em cada microsserviço e política de CORS configurada no API Gateway.
- **RNF03 — Comunicação Assíncrona:** A integração de saldo entre `ms-transaction` e `ms-user` e o disparo de e-mails pelo `ms-email` devem utilizar mensageria via RabbitMQ.
- **RNF04 — Portabilidade e Orquestração:** Todo o ecossistema (8 containers) deve ser inicializável com um único comando `docker-compose up --build`.
- **RNF05 — Rastreabilidade Ágil:** Todas as entregas devem ser rastreadas via histórico incremental de commits no GitHub, documentação de cerimônias em `/docs` e Releases versionadas a cada Sprint (`v0.1.0` → `v1.0.0`).
