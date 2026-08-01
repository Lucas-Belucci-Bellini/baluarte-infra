# baluarte-infra

Domínio do [Projeto Nexus Baluarte](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte).

**Responsabilidade:** Build, deploy, CI e empacotamento mobile.

**Estado:** `vazio` — nada foi extraído ainda. Enquanto este domínio não
estiver `estavel`, **a versão que vale é a do Projeto-Baluarte**.

---

## Biblioteca, não tela

Este domínio **não publica rota** e nunca vai publicar: ele é consumido pelos
outros, não navegado. `rotas: []` no manifesto é o estado correto, não um
domínio atrasado.

## O que vem do monólito

Arquivos que este domínio herda na extração:

- `.github/workflows/`
- `vite.config.js`
- `vercel.json`
- `capacitor.config.json`
- `api/`

## Contrato

Implementa o **contrato v1.0.0**
([`docs/NEXUS-CONTRATO.md`](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/NEXUS-CONTRATO.md)).
Entrada única: [`baluarte.module.js`](baluarte.module.js) — o orquestrador não
lê mais nada daqui.

- **Precisa:** — (não depende de ninguém)
- **Não importa outro domínio direto.** Só o `core` e o contrato.

`npm run verificar` valida o manifesto contra o contrato — e roda no CI.

## Rodar

```bash
npm install
npm run verificar    # o manifesto bate com o contrato?
```

## Regras herdadas

- **JS puro (ES2022)**, sem TypeScript e sem framework. Vite só empacota.
- **Tokens primeiro:** nada de hex ou px solto — sempre `variables.css`.
- **Por feature:** branch própria → commit → PR draft → merge com CI verde.
- **Validar no navegador**, não só no build.
- **Número sem fonte não entra.** O que não foi medido aparece como ausente,
  nunca como zero.
