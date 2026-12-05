# Festas na Air Fryer — Mesa de Casa

Landing page da edição especial **Festas na Air Fryer** (150 receitas para Natal e Ano Novo + 4 bônus), construída em **React + Vite**, layout mobile-first, paleta verde/creme/vermelho natalino.

## Estrutura

```
├── codigo-fonte/   # Projeto React + Vite editável (fonte da verdade)
├── site-pronto/    # Build compilado pronto para publicar na raiz da hospedagem
├── documentacao/   # Copy, estratégia e diretrizes visuais do projeto
└── LEIA-ME.txt     # Instruções originais do pacote
```

## Pixel do Facebook (Meta Ads)

O Pixel **900080772936894** já está configurado:

- **PageView** — disparado automaticamente no carregamento da página (código no `index.html`).
- **InitiateCheckout** — disparado ao clicar no botão de compra, com `content_name`, `value` (R$ 19,90) e `currency` (BRL), implementado em `src/App.jsx`.

## Como rodar

Requisitos: Node.js 22.12+ e pnpm.

```bash
cd codigo-fonte
pnpm install
pnpm run dev      # ambiente de desenvolvimento
pnpm run build    # gera a build em dist/
```

## Como publicar

1. Envie todo o conteúdo de `site-pronto/` para a raiz da hospodagem (servidor HTTP/HTTPS).
2. Para regenerar a build: rode `pnpm run build` em `codigo-fonte/` e copie o conteúdo de `dist/` para `site-pronto/`.

## Link de pagamento

Edite `codigo-fonte/src/comercial.js` e preencha `checkoutUrl` com o seu link de checkout, depois gere uma nova build. Enquanto estiver vazio, o botão exibe a mensagem de checkout em preparação.
