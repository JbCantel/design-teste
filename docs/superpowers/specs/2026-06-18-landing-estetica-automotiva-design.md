# Landing Page — Estética Automotiva (Teste Visual)

**Data:** 2026-06-18
**Tipo de projeto:** Teste de estética/design, sem cliente real. Conteúdo em lorem ipsum.
**Modo (CLAUDE.md):** Modo Moderno — HTML5/CSS3/JS + GSAP/ScrollTrigger/Lenis/Swiper/Splitting via CDN.

## Objetivo

Validar uma direção visual "premium" para um nicho de estética/detailing automotivo, em branco com preto e vermelho como detalhes, sem texto real (lorem ipsum) e sem integrações de backend reais. Serve como peça de exploração antes de aplicar o estilo a um cliente real.

## Identidade visual

- **Paleta:**
  - `--color-white: #FAFAFA` (fundo base)
  - `--color-white-pure: #FFFFFF` (cards/superfícies elevadas)
  - `--color-black: #0A0A0A` (texto, seções de contraste, footer)
  - `--color-red: #E10600` (CTAs, ícones, linhas/bordas de destaque, hover states)
  - Vermelho é usado **só como detalhe** — nunca como cor de fundo de área grande.
- **Tipografia:** duas famílias via Google Fonts.
  - Display condensada/bold para headlines (Oswald ou Bebas Neue).
  - Sans neutra para corpo de texto (Inter ou Manrope).
- **Stack de animação (CDN, sem build):** GSAP + ScrollTrigger, Lenis (smooth scroll), Swiper.js (carrosséis), Splitting.js (texto letra a letra no hero).

## Estrutura da página

1. **Hero** — fullscreen, imagem de fundo (Unsplash, tema detailing/reflexo de carro) com overlay gradiente preto→transparente. Headline com reveal letra a letra (Splitting.js + GSAP), subheadline, CTA vermelho, linha vertical vermelha decorativa, indicador de scroll animado.
2. **Serviços** — grid de 4 cards (lavagem técnica, polimento, vitrificação, PPF): ícone + título + descrição lorem. Hover com elevação leve e borda/acento vermelho. Reveal em stagger via ScrollTrigger.
3. **Galeria antes/depois** — comparador de imagem com slider arrastável (clip-path + JS), pares de imagens Unsplash simulando "sujo/limpo" ou "opaco/polido". Seção em fundo preto para contraste.
4. **Diferenciais** — layout split (imagem à esquerda/direita + lista de diferenciais à frente). Contadores numéricos animados ao entrar na viewport (ex: "+500 carros atendidos", lorem-style).
5. **Depoimentos** — carrossel Swiper com cards de depoimento, avaliação em estrelas (vermelho), avatar placeholder, texto lorem.
6. **CTA final** — faixa preta full-width, headline branca grande, botão vermelho central.
7. **Contato (visual apenas)** — formulário estilizado (nome, email, telefone, mensagem) com validação JS de front-end apenas; **sem envio real, sem backend, sem PHP**.
8. **Footer** — fundo preto, logo, navegação âncora, ícones sociais, copyright.

**Componente fixo:** popup de WhatsApp flutuante (`bottom: 20px; right: 20px`), número placeholder `5511999999999`, mensagem pré-preenchida "Olá, vim pelo site", animação de pulso sutil.

## Detalhes que materializam o conceito "premium"

- Cursor customizado (ponto vermelho) em desktop (com fallback para cursor padrão em touch/mobile).
- Sublinhado animado em links de navegação.
- Marquee sutil com tags de serviço (ex: "DETAILING — POLIMENTO — PPF — VITRIFICAÇÃO —" em loop).
- Textura de grain/noise muito leve sobreposta nas seções pretas.
- Micro-interação magnética no botão do CTA principal (segue o cursor levemente ao hover).
- Respeitar `prefers-reduced-motion`: desativar parallax/scroll-driven animations e reduzir transições quando o usuário tiver essa preferência ativada no sistema.

## Imagens

Todas via URLs do Unsplash (sem download/hospedagem local), tema carros/detailing automotivo. Usadas apenas como placeholder visual — substituíveis por fotos reais do cliente quando o projeto evoluir para um caso real.

## Fora de escopo (decisão explícita)

- Sem página de privacidade/LGPD.
- Sem banner de cookies.
- Sem formulário funcional (PHPMailer/SMTP) — é só visual.
- Sem página de "obrigado" pós-envio.
- Sem conteúdo real/copywriting — tudo em lorem ipsum.
- Sem SEO/meta tags elaboradas (não é pra publicar).

Essas exclusões valem só para esta peça de teste. Se o conceito for aprovado e reaplicado a um cliente real, o checklist completo do CLAUDE.md (LGPD, formulário com PHPMailer, SEO, etc.) volta a valer.

## Estrutura de arquivos

```
design-teste/
├── index.html
├── /assets
│   ├── /css/style.css
│   ├── /js/script.js
│   └── /icons (SVGs inline ou arquivos individuais)
└── docs/superpowers/specs/2026-06-18-landing-estetica-automotiva-design.md
```

## Critérios de sucesso / "teste"

- Abre corretamente via Live Server (`http://127.0.0.1:5500`) sem erros de console.
- Responsivo em 320px, 768px, 1024px, 1440px.
- Animações de scroll funcionam suavemente (sem jank perceptível) em desktop.
- `prefers-reduced-motion` respeitado.
- Paleta aplicada conforme especificado (branco dominante, preto/vermelho só em detalhe — nenhuma seção deve ficar "pesada" de vermelho).
- Nenhum link quebrado entre as âncoras internas da página.

## Notas de versionamento

Um repositório git local foi inicializado nesta pasta especificamente para viabilizar o processo de implementação por subagents (revisão por diff a cada task). É uso interno da ferramenta — não faz parte do fluxo de Git que o usuário ainda está aprendendo, conforme CLAUDE.md.
