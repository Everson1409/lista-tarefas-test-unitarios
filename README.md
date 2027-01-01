# Lista de Tarefas

## Sobre o projeto

Aplicação web desenvolvida como atividade prática do curso de Desenvolvimento Full Stack da EBAC, utilizando Next.js e TypeScript.

O objetivo é permitir que o usuário organize suas tarefas, acompanhe o que já foi concluído e visualize a quantidade de tarefas pendentes.

## Aplicação publicada

Acesse a aplicação: **[COLOQUE AQUI A URL DA VERCEL]**

## Funcionalidades

- Listar tarefas cadastradas.
- Adicionar novas tarefas.
- Excluir tarefas.
- Marcar tarefas como concluídas.
- Desmarcar tarefas concluídas.
- Visualizar a quantidade total de tarefas.
- Acompanhar a quantidade de tarefas concluídas e pendentes.
- Impedir o cadastro de tarefas vazias.

## Tecnologias utilizadas

- Next.js 15
- React
- TypeScript
- Jest
- React Testing Library
- Testing Library Jest DOM
- GitHub Actions
- Vercel

## Integração e entrega contínua (CI/CD)

O projeto utiliza GitHub Actions para automatizar o processo de integração e entrega contínua.

O pipeline é dividido em três jobs:

**1. Test**
- Instala as dependências.
- Executa os testes automatizados com Jest.

**2. Build**
- Executa o ESLint.
- Gera a build de produção do Next.js.

**3. Deploy**
- Publica automaticamente a aplicação na Vercel.
- Executado após a aprovação dos jobs anteriores, somente em atualizações da branch `main`.

O fluxo garante que a aplicação passe pelos testes e pela validação da build antes de ser publicada.

## Como instalar o projeto

Primeiro, clone o repositório:

```bash
git clone https://github.com/Everson1409/lista-tarefas-test-unitarios.git
```

Entre na pasta do projeto:

```bash
cd lista-tarefas-test-unitarios
```

Instale as dependências:

```bash
npm install
```

## Como executar a aplicação

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Depois, acesse:

http://localhost:3000

## Como executar os testes

Para executar todos os testes:

```bash
npm test
```

Para executar os testes e gerar o relatório de cobertura:

```bash
npm test -- --coverage
```

## Testes automatizados

Foram desenvolvidos testes para verificar:

- Renderização da página.
- Adição e exclusão de tarefas.
- Conclusão e desmarcação de tarefas.
- Atualização dos contadores.
- Validação do campo de cadastro.
- Funcionamento isolado do hook de contagem.

A cobertura obtida durante a execução dos testes foi de 100% em Statements, Branches, Functions e Lines.