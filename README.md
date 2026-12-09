<<<<<<< HEAD
# Anne Patrocínio — Estética & Bem-estar | Landing Page

Landing page profissional para a clínica **Anne Patrocínio — Estética & Bem-estar**, localizada em **Ubá-MG**. Desenvolvida com HTML5, CSS3 e JavaScript vanilla, focada em performance, acessibilidade e design responsivo.

---

## 🌐 Demo

> Abra `index.html` no navegador ou use a extensão **Live Server** no VS Code.

---

## ✨ Seções da Página

| Seção | ID | Descrição |
|-------|-----|-----------|
| **Hero** | `#hero` | Apresentação principal com CTA para WhatsApp e foto da profissional (900×1100) |
| **Sobre** | `#sobre` | História da Anne Patrocínio e pilares do atendimento |
| **Serviços** | `#servicos` | 12 serviços em 2 abas com carrossel horizontal: **Facial & Peelings** (7) e **Massagens, Terapias & Corporal** (5) |
| **Spa em Eventos** | `#spa-eventos` | Escalda-pés para casamentos/eventos em 3 formatos com imagens (Íntimo, Médio, Grande) |
| **Diferenciais** | `#diferenciais` | Provas de qualidade e etapas da experiência |
| **Contato** | `#contato` | Formulário rápido que abre WhatsApp com mensagem pré-preenchida |
| **Footer** | — | Navegação, contato, localização (Ubá-MG) e Instagram |

---

## 🛠 Tecnologias

- **HTML5** — Semântico, acessível (ARIA, landmarks, skip link)
- **CSS3** — Custom Properties (variáveis), Grid, Flexbox, animações, media queries, scroll-snap
- **JavaScript (Vanilla)** — IntersectionObserver (reveal), tabs, carrossel horizontal, image fallback, WhatsApp deep links

---

## 📁 Estrutura do Projeto

```text
anne-portifolio/
├── index.html
├── styles/
│   └── style.css
├── scripts/
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── logotipo.PNG              # Logo reduzida (header, favicon) — 24KB
│   │   └── logocompleta.PNG          # Logo completa (footer) — 218KB
│   ├── hero-profissional.png         # Foto hero (900×1100) — Profissional/Clínica
│   ├── servicos/                     # 📸 12 serviços (800×600 cada)
│   │   ├── limpeza-de-pele.png
│   │   ├── limpeza-de-pele-skin-premium.png
│   │   ├── recuperacao-pre-limpeza-de-pele.png
│   │   ├── peeling-anti-idade.png
│   │   ├── peeling-hidratante-antioxidante.png
│   │   ├── peeling-clareador.png
│   │   ├── massagem-facial.png
│   │   ├── massagem-relaxante.png
│   │   ├── massagem-relaxante-pedras-quentes.png
│   │   ├── drenagem-linfatica.png
│   │   ├── ventosa.png
│   │   └── microagulhamento.png
│   └── spa-eventos/                  # 📸 4 imagens Spa em Eventos
│       ├── spa-eventos-capa.png      # 1200×600 (cabeçalho seção - opcional)
│       ├── evento-intimo.png         # 800×600
│       ├── evento-medio.png          # 800×600
│       └── grande-evento-casamento.png # 800×600
```

---

## 🚀 Como Rodar Localmente

1. Abra a pasta no **VS Code**
2. Instale a extensão **Live Server**
3. Clique com botão direito em `index.html` → **Open with Live Server**
4. O site abre em `http://127.0.0.1:5500` (ou porta similar)

---

## 📸 Imagens Placeholder Geradas (Prontas para Photoshop)

Todas as imagens abaixo foram **geradas automaticamente** como placeholders com grid sutil, label e dimensões indicadas. **Abra cada `.png` no Photoshop e substitua pela arte/foto final mantendo exatamente o mesmo caminho e dimensões.**

### Hero
| Arquivo | Dimensões | Uso |
|---------|-----------|-----|
| `assets/hero-profissional.png` | **900 × 1100 px** (proporção ~9:11, vertical) | Foto da profissional/clínica no Hero (lado direito) |

### Serviços (Carrossel Horizontal) — 12 arquivos, todos **800 × 600 px** (4:3)
| Arquivo | Dimensões | Serviço |
|---------|-----------|---------|
| `assets/servicos/limpeza-de-pele.png` | 800 × 600 | Limpeza de Pele |
| `assets/servicos/limpeza-de-pele-skin-premium.png` | 800 × 600 | Limpeza de Pele - Skin Premium |
| `assets/servicos/recuperacao-pre-limpeza-de-pele.png` | 800 × 600 | Recuperação Pré-Limpeza de Pele |
| `assets/servicos/peeling-anti-idade.png` | 800 × 600 | Peeling Anti-Idade |
| `assets/servicos/peeling-hidratante-antioxidante.png` | 800 × 600 | Peeling Hidratante e Antioxidante |
| `assets/servicos/peeling-clareador.png` | 800 × 600 | Peeling Clareador |
| `assets/servicos/massagem-facial.png` | 800 × 600 | Massagem Facial |
| `assets/servicos/massagem-relaxante.png` | 800 × 600 | Massagem Relaxante |
| `assets/servicos/massagem-relaxante-pedras-quentes.png` | 800 × 600 | Massagem Relaxante c/ Pedras Quentes |
| `assets/servicos/drenagem-linfatica.png` | 800 × 600 | Drenagem Linfática |
| `assets/servicos/ventosa.png` | 800 × 600 | Ventosa |
| `assets/servicos/microagulhamento.png` | 800 × 600 | Microagulhamento |

### Spa em Eventos — 4 arquivos
| Arquivo | Dimensões | Uso |
|---------|-----------|-----|
| `assets/spa-eventos/spa-eventos-capa.png` | **1200 × 600 px** (2:1) | Imagem de cabeçalho da seção (opcional) |
| `assets/spa-eventos/evento-intimo.png` | **800 × 600 px** (4:3) | Card "Evento Íntimo" (até 15 convidados) |
| `assets/spa-eventos/evento-medio.png` | **800 × 600 px** (4:3) | Card "Evento Médio" (15 a 35 convidados) |
| `assets/spa-eventos/grande-evento-casamento.png` | **800 × 600 px** (4:3) | Card "Grande Evento & Casamentos" (acima de 35) |

### Como substituir no Photoshop
1. Abra o arquivo `.png` correspondente no Photoshop
2. Substitua o conteúdo pela foto/arte final
3. **Mantenha exatamente as mesmas dimensões em pixels** (não redimensione o canvas)
4. Salve como PNG (ou JPG otimizado se preferir, mas mantenha o nome do arquivo)
5. O site atualiza automaticamente — **nenhuma alteração de código necessária**

### Fallback automático (já implementado)
- Se a imagem **não existir** ou der erro 404, o JS substitui automaticamente por `assets/images/logotipo.PNG` (centralizado, opacidade 40%, `object-fit: contain`)
- O CSS prepara um **gradiente sutil terracota** como background enquanto a imagem carrega
- Funciona para serviços, spa-eventos e hero

---

## ♿ Acessibilidade

- **Skip link** para pular direto ao conteúdo
- **Landmarks semânticos**: `header`, `main`, `section`, `nav`, `footer`
- **ARIA**: `role="tablist/tab/tabpanel"`, `aria-selected`, `aria-controls`, `aria-label`, `role="region"` no carrossel
- **Foco visível** em todos os elementos interativos (outline 3px)
- **Contraste** WCAG AA em textos e botões
- **Navegação por teclado** nas abas de serviços (Enter/Space) e carrossel (ArrowLeft/ArrowRight)
- **Touch/swipe** nativo no carrossel mobile

---

## 📱 Responsividade

| Breakpoint | Comportamento |
|------------|---------------|
| **≥1200px** | Hero 2 colunas, carrossel 3-4 cards visíveis, spa-eventos 3 colunas |
| **981–1199px** | Container 1000px, carrossel ajusta largura dos cards |
| **721–980px** | Hero empilhado (imagem abaixo do texto), carrossel 2 cards visíveis, spa-eventos 2 colunas |
| **≤720px** | Single column natural, carrossel 1 card por vez, swipe touch, spa-eventos 1 coluna |
| **≤480px** | Raio reduzido, padding ajustado, botões full-width |

---

## 🔗 Links de WhatsApp (Deep Links)

Todos os CTAs usam `https://wa.me/5532984101157` com `text=` pré-preenchido:

| Origem | Mensagem de exemplo |
|--------|---------------------|
| Header / Footer / Hero | `Olá, gostaria de agendar um atendimento.` |
| Card de serviço (carrossel) | `Olá, gostaria de agendar Limpeza de Pele` |
| Formulário CTA | Nome + Telefone + Mensagem digitada pelo usuário |
| Spa em Eventos | `Olá, gostaria de solicitar orçamento para Evento Íntimo (Escalda-pés em evento até 15 convidados)` |

**Número oficial**: `(32) 9 8410-1157` → `5532984101157` (formato internacional)

---

## 🎨 Paleta de Cores (CSS Custom Properties)

```css
:root {
  --terracotta: #9B6164;       /* Primária: CTAs, badges, ícones */
  --terracotta-dark: #A4696C;  /* Hover/gradientes */
  --charcoal: #2B2828;         /* Títulos, texto escuro */
  --off-white: #FAF7F6;        /* Fundo principal */
  --cream: #F5EFEF;            /* Fundo secundário */
  --white: #FFFFFF;            /* Cartões, botões ghost */
}
```

---

## 📝 Scripts Principais (`scripts/main.js`)

| Função | Descrição |
|--------|-----------|
| **IntersectionObserver** | Reveal on scroll (`.reveal` → `.is-visible`) |
| **Tabs de Serviços** | Troca painéis Facial/Corporal com teclado e ARIA |
| **Carrossel Horizontal** | Scroll suave + snap + setas + teclado (←/→) + swipe touch |
| **Image Fallback** | `error` event em `.service-card__image img[data-fallback]` e `.spa-evento__image img[data-fallback]` |
| **CTA Form** | Monta mensagem + abre `wa.me` em nova aba |
| **Ano dinâmico** | `<span data-year>` preenchido com `new Date().getFullYear()` |

---

## ✅ Checklist de Qualidade (Revisão Final)

- [x] **HTML válido** (W3C Validator)
- [x] **CSS sem erros** (custom properties, grid, flex, scroll-snap)
- [x] **JS sem erros de console** (IntersectionObserver, tabs, carrossel, fallback, form)
- [x] **Todos os anchors funcionam** (`#hero`, `#sobre`, `#servicos`, `#spa-eventos`, `#diferenciais`, `#contato`)
- [x] **WhatsApp links** abrem com mensagem correta em cada CTA
- [x] **Responsivo** testado em 320px, 768px, 1024px, 1440px
- [x] **Acessibilidade**: skip link, foco visível, ARIA, contraste, navegação teclado/touch
- [x] **Performance**: `loading="lazy"` nas imagens (exceto hero `eager`), `loading="eager"` no hero, CSS/JS otimizados
- [x] **Favicon** + **apple-touch-icon** configurados
- [x] **Meta description** otimizada para SEO local (Ubá-MG)
- [x] **Sem textos de template** (Essenza, (11) 9999, portfolio, etc.)
- [x] **Imagens placeholder geradas** com dimensões exatas documentadas
- [x] **Hero redesenhado**: sem stats cards, sem agenda lateral, com foto profissional 900×1100
- [x] **Serviços em carrossel horizontal**: scroll-snap, setas, teclado, swipe touch
- [x] **Spa em Eventos com imagens**: 3 cards com fotos 800×600 cada

---

## 👩‍💻 Autor

**Anne Patrocínio — Estética & Bem-estar**  
Ubá - MG | WhatsApp: (32) 9 8410-1157 | Instagram: @annepatrocinioestetica

---

## 📄 Licença

Projeto privado para uso comercial da clínica Anne Patrocínio. Não licenciado para redistribuição.
