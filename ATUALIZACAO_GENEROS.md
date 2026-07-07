# 🎼 Compositor RÉssonância v2 — Atualização de Gêneros

## O que mudou nesta versão

### 1. ✅ BUG CORRIGIDO: artistas travados por gênero
Antes, ao escolher "Funk" ainda apareciam Jorge & Mateus, Marília, etc. **Resolvido.**
Agora cada gênero mostra SÓ os seus artistas:
- Escolheu **Pagode** → só Menos É Mais, Turma do Pagode, Dilsinho, Thiaguinho, Sorriso Maroto, Ferrugem, Péricles
- Escolheu **Sertanejo** → só os 8 sertanejos originais
- E assim por diante

Ao trocar de gênero, o artista reseta automaticamente pra "Nenhum" (não fica um artista de outro gênero preso).

### 2. ✅ Estrutura da letra muda por gênero
Cada gênero agora tem sua própria **gramática estrutural**, extraída das letras reais que você mandou:
- **Sertanejo:** curto, refrão cedo e repetido, sem ponte elaborada
- **Pagode:** cíclico, refrão repetido à exaustão, chamada-e-resposta de roda
- **Forró/Piseiro:** enxuto, refrão curtíssimo e MUITO repetido, contraste letra triste + batida dançante
- **Pop:** estrutura completa com pré-refrão (build-up), ponte e pós-refrão
- **MPB:** mais livre e poético, menos repetição, valoriza a progressão da letra
- **Gospel/Evangélico:** cresce pra um clímax de adoração, ministração repetida
- **Católico:** contemplativo, linguagem litúrgica/mariana, repetição orante

### 3. ✅ 8 gêneros, ~48 artistas com fichas reais
Todas as fichas foram construídas a partir das **225 letras** que você enviou (não de chute).

| Gênero | Artistas |
|--------|----------|
| 🤠 Sertanejo | 8 (originais) |
| 🥁 Pagode | 7 |
| 🪗 Forró/Piseiro | 6 |
| 🎤 Pop | 7 |
| 🎼 MPB | 7 |
| 🙌 Gospel/Evangélico | 7 |
| ✝️ Católico | 7 |

---

## 🚀 Como atualizar no GitHub/Vercel

Esta versão tem **arquivos novos** e **arquivos modificados**. O mais seguro é substituir a pasta inteira.

### Arquivos NOVOS (não existiam antes):
- `lib/generos.js` — o mapa de gêneros × artistas (coração do travamento)
- `lib/generos/` — 6 arquivos de estrutura de gênero (pagode.md, forro.md, pop.md, mpb.md, evangelico.md, catolico.md)
- `lib/fichas_generos/` — 41 fichas de artistas dos novos gêneros

### Arquivos MODIFICADOS:
- `lib/knowledge.js` — agora recebe (generoId, estiloId) e injeta a estrutura + ficha certa
- `pages/api/compose.js` — passa o generoId
- `pages/index.js` — dropdowns encadeados (gênero → artistas travados)

### Passo a passo (substituição total — recomendado):
1. Baixe o ZIP e descompacte
2. No GitHub, você pode:
   - **Opção fácil:** apagar o repositório antigo e subir esta pasta inteira, OU
   - **Opção cirúrgica:** subir os arquivos novos + substituir os 3 modificados
3. Vercel faz redeploy automático
4. Suas variáveis de ambiente continuam as mesmas (nada muda no login/API)

**Importante:** a pasta `data/alunos.js` continua igual — sua lista de alunos é preservada.

---

## ⚠️ Detalhe sobre o dropdown "Marina Sena"
Marina Sena aparece em DOIS gêneros (Pop e MPB), porque ela transita nos dois. Cada um tem uma ficha levemente diferente (no Pop, mais dançante; na MPB, mais orgânica). Isso é proposital.

---

## O que NÃO mudou
- Login, autenticação, lista de alunos
- Visual, cores, fontes, histórico
- O formato de saída da composição (mesmo JSON, mesma tela de resultado)
- As 8 fichas de sertanejo originais (preservadas 100%)
