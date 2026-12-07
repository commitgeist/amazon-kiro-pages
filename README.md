# Kiro: desenvolvimento com intenção

Landing page e documentação técnica sobre o Kiro, com exemplos de uso, specs versionadas, agent hooks e steering para desenvolver com contexto.

O projeto é um site estático com duas rotas:

| Rota | Conteúdo |
| --- | --- |
| `/` | Landing page com apresentação, casos de uso e fluxo spec-driven. |
| `/docs` | Documentação técnica navegável, com a spec de desenvolvimento. |

Não há backend, banco de dados, autenticação nem variáveis de ambiente obrigatórias.

## Stack

- [Vite 5](https://vite.dev/) para build e servidor de desenvolvimento
- [React 18](https://react.dev/) para os componentes
- CSS puro com os tokens da identidade visual
- Roteamento simples por `pathname`, sem react-router

## Requisitos

- Node.js 18 ou superior
- npm

## Como rodar

```bash
npm install       # instala as dependências
npm run dev       # servidor local em http://localhost:5173
npm run build     # gera o build de produção em dist/
npm run preview   # serve o build localmente para conferência
```

## Estrutura

```
.
├── docs/
│   └── SPEC.md          # spec de engenharia (exibida em /docs)
├── public/
│   └── _redirects       # fallback de SPA para hosts como Netlify
├── src/
│   ├── components/      # seções da landing page
│   ├── pages/
│   │   └── Docs.jsx     # página /docs
│   ├── App.jsx          # escolhe a rota pelo pathname
│   ├── main.jsx         # ponto de entrada do React
│   └── styles.css       # estilos e tokens da marca
├── index.html
├── package.json
└── vite.config.js
```

## Deploy

O `npm run build` gera arquivos estáticos em `dist/`, que podem ser publicados em qualquer host com CDN (S3 + CloudFront, Netlify, Cloudflare Pages etc.). Em produção não roda nenhum processo Node.

Como as rotas são resolvidas no navegador, o host precisa de **fallback de SPA**: qualquer rota desconhecida deve devolver `index.html` com status 200. Sem isso, recarregar a página em `/docs` gera 404.

- **Netlify / Cloudflare Pages:** o arquivo `public/_redirects` já resolve.
- **S3 + CloudFront:** configure uma resposta de erro personalizada (403 e 404 → `/index.html`, status 200).

Para cache, os assets em `dist/assets/` têm hash no nome e podem ter cache longo. O `index.html` deve ser sempre revalidado.

## Documentação

A spec completa de engenharia, com arquitetura, design system, decisões técnicas (ADRs), critérios de aceite e roadmap, está em [`docs/SPEC.md`](docs/SPEC.md).
