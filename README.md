# LF7AI — Landing Page (Astro 5 · Pronta para Wix-managed Headless)

Landing page oficial da campanha **LF7AI** para negócios locais, estruturada em **Astro 5 + TypeScript + Tailwind CSS v4 + `@astrojs/react`** com hidratação seletiva por ilhas e preparada para hospedagem na infraestrutura da Wix via **Wix-managed Headless**.

- Sem login obrigatório para visitantes
- Sem chamadas à API do Gemini e sem backend próprio
- Sem `wix.config.json` nem credenciais fictícias (pronta para vinculação direta com sua conta Wix)
- Imagens e logomarca incluídas localmente em `public/images/`

---

## Estrutura principal do projeto

```text
.
├── astro.config.mjs               # Configuração Astro 5 + React + Tailwind v4
├── package.json                   # Dependências e scripts (dev, build, preview, lint)
├── public/
│   └── images/                    # Logomarca oficial LF7AI e fotos das prévias
├── src/
│   ├── config/
│   │   └── campaignConfig.ts      # Arquivo único de textos, WhatsApp, projetos, FAQ e condições
│   ├── components/                # Componentes React reaproveitados com hidratação seletiva
│   ├── layouts/
│   │   └── BaseLayout.astro       # Shell HTML5, meta tags, fontes e acessibilidade
│   ├── pages/
│   │   └── index.astro            # Rota principal da landing page
│   └── styles/
│       └── global.css             # Paleta, tipografia e utilitários dourado champanhe
└── tsconfig.json
```

---

## Onde editar textos, WhatsApp, projetos e condições

Todo o conteúdo editável da campanha está centralizado em **`src/config/campaignConfig.ts`**:

- **WhatsApp e mensagem preenchida**: altere `WHATSAPP_URL` e `campaignConfig.contact` (`personName`, `whatsappDisplay`, `ctaLabel`, `heroSupportLine`). Todos os botões verdes da página usam esse mesmo destino automaticamente.
- **Headline (convite vs. divulgação pública)**: altere `campaignConfig.headlineVariant` entre `'pre-selected'` e `'public'`, ou edite os textos em `campaignConfig.heroVariants`.
- **Condições comerciais**: em `campaignConfig.commercialConditions`, você pode ajustar `freeCreationOnly`, `mandatoryCostNotice` e `wixPartnerConfirmed`.
- **Projetos do portfólio**: edite o array `campaignConfig.portfolio.projects` (segmento, descrição, `liveUrl`, `isDemo`, imagem e rótulos da prévia).
- **Depoimentos**: adicione itens reais e autorizados em `campaignConfig.testimonialsSection.items`. Enquanto o array estiver vazio, a seção permanece oculta.
- **FAQ**: edite as perguntas e respostas em `campaignConfig.faq.items`.
- **Imagens e logomarca**: substitua os arquivos em `public/images/` mantendo o nome ou atualize os caminhos em `src/config/campaignConfig.ts`.

---

## Como exportar, vincular à Wix, testar e publicar

### 1. Exportar o projeto
Exporte ou baixe a pasta completa do projeto para o seu computador e abra um terminal na raiz do projeto.

### 2. Instalar as dependências
Use Node.js 18.20+ (recomendado Node 20 LTS):

```bash
npm install
```

### 3. Testar localmente antes da vinculação
Para iniciar o servidor de desenvolvimento local em `http://localhost:3000`:

```bash
npm run dev
```

Para validar o build de produção e visualizar localmente:

```bash
npm run build
npm run preview
```

### 4. Vincular à sua conta Wix (Wix-managed Headless)
Na raiz do projeto, execute o comando oficial da Wix:

```bash
npm create @wix/new@latest -- headless link
```

Siga as instruções interativas do CLI oficial para:
1. Fazer login na sua conta Wix;
2. Selecionar ou criar o projeto Headless que receberá esta landing page;
3. Gerar o vínculo oficial do projeto com sua conta (como o `wix.config.json` e o adaptador/configuração Wix aplicáveis).

### 5. Publicar na infraestrutura da Wix
Após concluir o vínculo, utilize o fluxo de preview/publicação indicado pelo CLI da Wix (por exemplo, `npx wix dev` para prévia integrada e `npx wix release` / `npx wix publish` conforme a versão configurada pelo comando `headless link`).
