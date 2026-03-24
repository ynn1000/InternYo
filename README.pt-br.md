[🇺🇸 Read in English](README.en.md)

# InternYo 

Aplicação fullstack para gerenciamento de candidaturas de emprego. Desenvolvida para centralizar e organizar o processo seletivo, permitindo registrar, acompanhar e atualizar o status de cada vaga em um só lugar.

---

## Funcionalidades

- Cadastro e autenticação de usuários com JWT
- Criação, edição e exclusão de candidaturas
- Acompanhamento de status por candidatura (Interesse, Pendente, Contratado, Rejeitado, Desistido)
- Visualização detalhada de cada vaga
- Interface responsiva com modais de confirmação

---

## Tecnologias

### Frontend
- React + TypeScript
- Requisições com Axios
- Estilização com CSS

### Backend
- Java
- Spring Boot
- Spring Security + JWT
- Spring Data JPA + Hibernate
- PostgreSQL
- Lombok para boilerplate

---

## Como rodar o projeto

### Pré-requisitos
- Node.js
- Java 17+
- PostgreSQL

### Backend

1. Crie um banco de dados PostgreSQL chamado `InternYo`
2. Configure as credenciais em `Backend/InternYo/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/InternYo
spring.datasource.username=seu_usuario
spring.datasource.password=sua_senha
spring.jpa.hibernate.ddl-auto=update
```
3. Rode a aplicação:
```bash
cd Backend/InternYo
./mvnw spring-boot:run
```
O servidor sobe em `http://localhost:8080`

### Frontend

```bash
cd Frontend
npm install
npm run dev
```
A aplicação abre em `http://localhost:5173`
Rotas disponíveis:
- `/auth/register` — cadastro
- `/auth/login` — login
- `/home` — candidaturas
- `/dashboard` — dashboard

---

## Estrutura do projeto

```
InternYo/
├── Backend/
│   └── InternYo/         # API REST em Spring Boot
└── Frontend/             # Interface em React + TypeScript
```

---

## futuras adições

- Diferentes temas 🎨
- Mensageria com RabbitMQ 📨
- Dashboard com estatísticas 📊
- Estilização de login/ register
- Mais features no futuro! ✨
