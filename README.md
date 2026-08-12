# Vetor Fibra — Landing page para provedor de internet

Landing page estática construída com **Astro 7** e **Tailwind CSS 4**.
Estrutura baseada no modelo-3 da Drible Propaganda, com identidade visual própria.

## Rodar o projeto

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # visualiza o build final
```

Requer Node 22.12 ou superior.

## Personalizar

Praticamente tudo que muda de cliente para cliente está em **um único arquivo**.

### `src/data/site.ts`

| Bloco | O que controla |
|---|---|
| `empresa` | Nome, slogan, telefone, WhatsApp, e-mail, endereço, CNPJ, links da central do assinante |
| `cidades` | Regiões atendidas (seletor de cobertura, rodapé e JSON-LD) |
| `menu` | Itens da navegação (o `href` aponta para o `id` da seção) |
| `planos` | Velocidade, nome, preço, perfil de uso e benefícios de cada card. Use `destaque: true` no plano em evidência |
| `diferenciais` | Os três blocos ao lado do verificador de cobertura |
| `indicadores` | Os quatro números abaixo do hero |
| `depoimentos` | Avaliações de clientes |
| `institucional` | Texto de "Quem somos", missão e visão |
| `faq` | Perguntas e respostas do accordion |
| `redes` | Links das redes sociais |

Adicionar um quarto plano ou uma sétima pergunta funciona sem tocar em nenhum componente.

### Cores e tipografia — `src/styles/global.css`

As cores ficam no bloco `@theme` como variáveis do Tailwind:

```css
--color-tinta:   #070c18;  /* fundo escuro */
--color-fibra:   #38f2c0;  /* acento principal */
--color-pulso:   #5b7cff;  /* acento secundário */
--color-papel:   #f4f6fa;  /* fundo claro */
--color-nevoa:   #8895ae;  /* texto secundário no escuro */
--color-grafite: #1c2740;  /* texto secundário no claro */
```

Trocar `--color-fibra` muda botões, ícones, etiquetas e os feixes de luz do hero de uma vez.
As fontes (Familjen Grotesk, Inter e IBM Plex Mono) são carregadas em `src/layouts/Layout.astro`.

### Logo

`src/components/Logo.astro` é um SVG inline. Para usar a logo do cliente, substitua o
conteúdo do arquivo pelo SVG dele ou troque por uma `<img>` apontando para `public/`.

## Estrutura

```
src/
├── components/
│   ├── Topbar.astro              barra superior com contatos
│   ├── Header.astro              cabeçalho fixo + menu mobile
│   ├── Logo.astro                marca em SVG
│   ├── Hero.astro                feixes de fibra animados + indicadores
│   ├── Planos.astro              cards de planos
│   ├── Cobertura.astro           seletor de região + diferenciais
│   ├── Institucional.astro       quem somos, missão e visão
│   ├── Depoimentos.astro         avaliações
│   ├── CtaFaixa.astro            faixa de chamada para ação
│   ├── Faq.astro                 accordion de dúvidas
│   ├── Footer.astro              rodapé
│   └── WhatsappFlutuante.astro   botão fixo
├── data/site.ts
├── layouts/Layout.astro
├── pages/index.astro
└── styles/global.css
```

## Detalhes de implementação

- **Quase zero JavaScript.** Só dois scripts: o menu mobile e o formulário de cobertura,
  que monta a mensagem e abre a conversa no WhatsApp. O FAQ usa `<details name="faq">`
  nativo, sem JS, e fecha um item ao abrir outro.
- **SEO.** Título, descrição, canonical, Open Graph e JSON-LD do tipo
  `InternetServiceProvider` com as cidades atendidas. Ajuste `site` em `astro.config.mjs`
  para o domínio real antes de publicar.
- **Acessibilidade.** Skip link, foco visível, `aria-expanded` no menu, hierarquia de
  headings correta e contraste acima de 4.5:1 nos textos.
- **Movimento.** Os pulsos de luz do hero e as animações de entrada respeitam
  `prefers-reduced-motion`.

## Publicar

`npm run build` gera `dist/`, que é HTML estático puro. Funciona em Netlify, Vercel,
Cloudflare Pages, GitHub Pages ou hospedagem compartilhada — basta subir a pasta.

## Antes de ir para produção

- [ ] Trocar os dados de `site.ts` pelos reais (o WhatsApp atual é o do modelo de referência)
- [ ] Substituir a logo em `Logo.astro` e o `public/favicon.svg`
- [ ] Ajustar `site` em `astro.config.mjs` para o domínio real
- [ ] Criar imagem de compartilhamento e adicionar `og:image` no `Layout.astro`
- [ ] Conferir se os depoimentos são reais e autorizados pelos clientes
- [ ] Revisar velocidades e preços com o comercial
