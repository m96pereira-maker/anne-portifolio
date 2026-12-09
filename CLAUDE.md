# CLAUDE.md — Regras do Repositório

## Projeto
Site estático (HTML, CSS, JS puro) da clínica **Anne Patrocínio — Estética & Bem-estar**, **Ubá - MG** (apenas cidade/estado, sem endereço/bairro).

## Contatos
- **WhatsApp**: (32) 9 8410-1157 → `5532984101157` (formato internacional)
- **Instagram**: @annepatrocinioestetica

## Arquitetura de Dados
- Fonte central: `dados.json`
- Fallback: `scripts/dados-fallback.js`
- Painel local de edição: `editor.html` (listado no `.gitignore`, **não vai ao GitHub Pages**)

## Identidade Visual
- **Paleta**: rosa queimado / terracota suave + grafite quente sobre fundos claros
- **Sem seção de depoimentos**
- Imagens modelo `.png` em `assets/` com **dimensões exatas** para substituição posterior no Photoshop

## Fluxo de Trabalho
1. **Sempre inspecione os arquivos** antes de alterar (Read → Edit/Write)
2. Mantenha mudanças **focadas no escopo solicitado**
3. Não faça alterações não pedidas ou "melhorias" fora do escopo