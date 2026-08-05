# OmniDesk

The OmniDesk is an omnichannel customer service platform designed to centralize messages from multiple communication channels, such as Instagram, WhatsApp, and Facebook, into a single administrative dashboard.

## Pré-requisitos

Para rodar o projeto localmente, é necessário ter instalado na sua máquina:
- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Configuração do Ambiente de Desenvolvimento

Siga os passos abaixo na ordem indicada para configurar a infraestrutura e o servidor backend.

### 1. Variáveis de Ambiente
Na raiz do projeto, crie um arquivo chamado `.env` e copie o conteúdo do arquivo `.env.example` para dentro dele.
Este arquivo contém as credenciais de acesso ao banco de dados local.

### 2. Subir o Banco de Dados (PostgreSQL)
Com o Docker Desktop aberto, abra o terminal na raiz do projeto e execute o comando abaixo para iniciar o contêiner do banco de dados:
\`\`\`bash
docker compose up -d
\`\`\`

### 3. Instalar Dependências do Backend
Navegue até a pasta do servidor e instale os pacotes do Node:
\`\`\`bash
cd backend
npm install
\`\`\`

### 4. Gerar Tipagens do Prisma
Ainda dentro da pasta `backend`, execute o comando abaixo para gerar o Prisma Client e evitar erros de compilação no TypeScript:
\`\`\`bash
npx prisma generate
\`\`\`

### 5. Iniciar o Servidor NestJS
Por fim, inicie a aplicação em modo de observação (watch mode):
\`\`\`bash
npm run start:dev
\`\`\`

O servidor estará rodando na porta 3000. Você pode testar se a API está funcionando acessando a rota de Health Check no navegador ou via cURL:
`http://localhost:3000/health`

## Scripts Úteis

Durante o desenvolvimento, você pode utilizar os seguintes comandos (certifique-se de estar dentro da pasta `backend`):

* **`npm run lint`**: Verifica se há erros de formatação ou quebra de regras do TypeScript.
* **`npm run lint --fix`**: Corrige automaticamente problemas simples de formatação (Prettier e ESLint).
* **`npx prisma migrate dev`**: Roda o assistente do Prisma para criar e aplicar novas tabelas no banco de dados sempre que o arquivo `schema.prisma` for alterado.