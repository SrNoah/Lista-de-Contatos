# Lista de Contatos (React + Redux Toolkit + Styled Components)

Aplicação simples para **adicionar, editar e remover** contatos (nome, e-mail, telefone).  
Armazena os dados no `localStorage` para persistência no navegador.

## Tecnologias
- React 18 + Vite
- Redux Toolkit + React-Redux
- Styled-Components

## Rodando localmente
```bash
npm install
npm run dev
```

Acesse o endereço mostrado no terminal (geralmente `http://localhost:5173`).

## Estrutura
- `src/features/contacts/contactsSlice.js` — estado global com Redux Toolkit (add/remove/update) + persistência.
- `src/components` — Formulário e lista de contatos.
- `src/App.jsx` — Layout e composição.
- `src/store.js` — configuração da store + middleware de persistência.

## Build para produção
```bash
npm run build
npm run preview
```

## Publicando no GitHub
1. **Crie o repositório** no GitHub (sem README, sem .gitignore, sem license).
2. **Inicialize e envie** daqui:
```bash
git init
git add .
git commit -m "feat: lista de contatos com React + Redux Toolkit + Styled Components"
git branch -M main
git remote add origin https://github.com/<SEU_USUARIO>/<SEU_REPOSITORIO>.git
git push -u origin main
```
Substitua `<SEU_USUARIO>` e `<SEU_REPOSITORIO>`.
# Lista-de-Contatos
