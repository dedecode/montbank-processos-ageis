# Arquitetura e Modelagem de Dados — MontBank

## 1. Arquitetura de Microsserviços

O MontBank utiliza uma arquitetura distribuída baseada em **Microsserviços (Spring Boot)**, **API Gateway**, **Mensageria Assíncrona (RabbitMQ)** e **PostgreSQL**, totalmente containerizada via **Docker Compose** na rede interna `backend-network`.

```mermaid
flowchart LR
    Client["Cliente Web\nReact Frontend (:8080)"] --> Gateway["API Gateway\nSpring Cloud (:8081)"]

    Gateway --> MSUser["ms-user (:8082)\nCadastro, Login JWT, Saldo"]
    Gateway --> MSCards["ms-cards (:8084)\nCRUD de Cartões"]
    Gateway --> MSTrans["ms-transaction (:8083)\nTransações & Histórico"]

    MSUser --> DB[("PostgreSQL 15 (:5432)\nBanco: montbank")]
    MSCards --> DB
    MSTrans --> DB

    MSUser <--> MQ[["RabbitMQ (:5672 / :15672)\nFilas Assíncronas"]]
    MSTrans <--> MQ
    MQ --> MSEmail["ms-email (:8085)\nEnvio de E-mails"]
```

---

## 2. Mapa de Serviços e Portas

| Container | Tecnologia | Porta Interna | Porta Exposta | Responsabilidade |
| :--- | :--- | :-: | :-: | :--- |
| `frontend` | React 19 | 8080 | `8080` | Interface web (Home, Login, Register, Profile, Cards, Transactions) |
| `api-gateway` | Java / Spring Boot | 8081 | `8081` | Roteamento centralizado e política CORS (`GatewayCorsConfig`) |
| `user` (`ms-user`) | Java / Spring Boot | 8082 | — | Gestão de usuários, JWT, saldo (`TB_USERS`) e mensageria |
| `transaction` (`ms-transaction`) | Java / Spring Boot | 8083 | — | Transferências e histórico (`TB_TRANSACTIONS`) |
| `cards` (`ms-cards`) | Java / Spring Boot | 8084 | — | CRUD de cartões (`TB_CARDS`) |
| `email` (`ms-email`) | Java / Spring Boot | 8085 | — | Consumo de eventos RabbitMQ para disparo de e-mails |
| `postgres` | PostgreSQL 15 Alpine | 5432 | — | Persistência relacional (`montbank`) |
| `rabbitmq` | RabbitMQ 3 Management | 5672 | `15672` (painel) | Broker de mensageria entre microsserviços |

---

## 3. Modelagem Relacional do Banco de Dados

```mermaid
erDiagram
    TB_USERS {
        UUID userId PK
        VARCHAR name
        VARCHAR CPF UK
        VARCHAR email UK
        VARCHAR password
        DECIMAL balance
    }
    TB_CARDS {
        UUID cardId PK
        VARCHAR cardName
        VARCHAR number
        DATE expireDate
        VARCHAR cvv
        VARCHAR type
        VARCHAR ownerName
        UUID owner FK
    }
    TB_TRANSACTIONS {
        UUID transactionId PK
        UUID sender FK
        VARCHAR senderName
        VARCHAR senderEmail
        DECIMAL amount
        VARCHAR receiver
        VARCHAR title
        TIMESTAMP createdAt
    }

    TB_USERS ||--o{ TB_CARDS : "possui (owner)"
    TB_USERS ||--o{ TB_TRANSACTIONS : "envia (sender)"
```
