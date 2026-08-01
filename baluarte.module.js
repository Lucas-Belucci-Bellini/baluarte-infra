/**
 * Entrada única do domínio — contrato v1.0.0.
 *
 * O orquestrador do Nexus não lê mais nada deste repositório além deste
 * arquivo. Tudo que o domínio publica (rotas, eventos, dependências) passa
 * por aqui — é o que impede a unificação de virar dependência invisível.
 *
 * Especificação: docs/NEXUS-CONTRATO.md no Projeto-Baluarte.
 */

export default {
  nome: 'infra',
  versao: '0.1.0',
  contrato: '1.0.0',
  natureza: 'biblioteca',

  /* Biblioteca: consumida, não navegada. Rota aqui é erro de contrato. */
  rotas: [],

  /* Declarar é obrigatório: evento não declarado é acoplamento escondido. */
  eventos: {
    emite: [],
    escuta: [],
  },

  precisa: [],

  /** Sobe quando o módulo entra. `ctx` traz router, bus, appState, storage. */
  async iniciar(_ctx) {},

  /** Desmonta: solte listener, timer e worker. O que sobra vaza entre rotas. */
  async parar() {},
};
