# Inventário de migração — baluarte-infra

> Gerado em 2026-08-01 a partir de `Lucas-Belucci-Bellini/Projeto-Baluarte`.
> **12 arquivos** em 12 grupos.

Esta lista não é um chute: cada padrão abaixo foi expandido contra a árvore real do
monólito por `gerar-nexus.py` (em `baluarte-docs`), que aborta se um padrão não casar
com nada. Se um arquivo sumiu do monólito, a próxima geração falha em vez de mentir.

O que a lista **não** garante: que o recorte por domínio esteja perfeito. Alguns
arquivos servem a dois domínios e a fronteira final só aparece quando a extração
acontecer de verdade. Divergiu? Corrija na tabela do gerador, não à mão aqui.

## Ordem de trabalho

1. Extrair os arquivos abaixo do monólito preservando o histórico (`git filter-repo`
   ou `git subtree`), não copiar e colar.
2. Ajustar os imports que atravessam a fronteira do domínio — cada um deles é uma
   dependência que precisa aparecer no `contrato.json`.
3. Fazer o domínio rodar isolado.
4. Registrar no orquestrador e validar no navegador.
5. Só então remover a cópia antiga do monólito.

## Arquivos mapeados

### `vite.config.js`

- `vite.config.js`

### `vercel.json`

- `vercel.json`

### `.vercelignore`

- `.vercelignore`

### `render.yaml`

- `render.yaml`

### `package.json`

- `package.json`

### `.nvmrc`

- `.nvmrc`

### `.github/workflows/ci.yml`

- `.github/workflows/ci.yml`

### `.github/workflows/codeql.yml`

- `.github/workflows/codeql.yml`

### `backend/Dockerfile`

- `backend/Dockerfile`

### `backend/server.py`

- `backend/server.py`

### `backend/requirements.txt`

- `backend/requirements.txt`

### `api/health.py`

- `api/health.py`

## Dependências declaradas

— (domínio de base, não depende de ninguém)

## Domínios que dependem deste

— nenhum
