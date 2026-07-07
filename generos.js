// ============================================================
// MAPA DE GÊNEROS × ARTISTAS — Compositor RÉssonância v2
// Cada gênero trava sua própria lista de artistas.
// Escolher um gênero → só aparecem os artistas daquele gênero.
// ============================================================

export const GENEROS = {
  sertanejo: {
    nome: 'Sertanejo / Sofrência',
    emoji: '🤠',
    arquivoEstrutura: null, // usa a base_conhecimento.md original + fichas
    artistas: [
      { id: 'nenhum', nome: 'Nenhum (estilo livre)' },
      { id: 'henrique_juliano', nome: 'Henrique & Juliano' },
      { id: 'jorge_mateus', nome: 'Jorge & Mateus' },
      { id: 'ze_neto_cristiano', nome: 'Zé Neto & Cristiano' },
      { id: 'matheus_kauan', nome: 'Matheus & Kauan' },
      { id: 'diego_victor_hugo', nome: 'Diego & Victor Hugo' },
      { id: 'gusttavo_lima', nome: 'Gusttavo Lima' },
      { id: 'luan_santana', nome: 'Luan Santana' },
      { id: 'marilia_mendonca', nome: 'Marília Mendonça' },
    ],
  },

  pagode: {
    nome: 'Pagode / Samba',
    emoji: '🥁',
    arquivoEstrutura: 'generos/pagode.md',
    artistas: [
      { id: 'nenhum', nome: 'Nenhum (estilo livre)' },
      { id: 'menos_e_mais', nome: 'Grupo Menos É Mais' },
      { id: 'turma_do_pagode', nome: 'Turma do Pagode' },
      { id: 'dilsinho', nome: 'Dilsinho' },
      { id: 'thiaguinho', nome: 'Thiaguinho' },
      { id: 'sorriso_maroto', nome: 'Sorriso Maroto' },
      { id: 'ferrugem', nome: 'Ferrugem' },
      { id: 'pericles', nome: 'Péricles' },
    ],
  },

  forro: {
    nome: 'Forró / Piseiro',
    emoji: '🪗',
    arquivoEstrutura: 'generos/forro.md',
    artistas: [
      { id: 'nenhum', nome: 'Nenhum (estilo livre)' },
      { id: 'joao_gomes', nome: 'João Gomes' },
      { id: 'baroes_pisadinha', nome: 'Os Barões da Pisadinha' },
      { id: 'mari_fernandez', nome: 'Mari Fernandez' },
      { id: 'nattan', nome: 'Nattan' },
      { id: 'ze_vaqueiro', nome: 'Zé Vaqueiro' },
      { id: 'wesley_safadao', nome: 'Wesley Safadão' },
    ],
  },

  pop: {
    nome: 'Pop Brasileiro',
    emoji: '🎤',
    arquivoEstrutura: 'generos/pop.md',
    artistas: [
      { id: 'nenhum', nome: 'Nenhum (estilo livre)' },
      { id: 'jao', nome: 'Jão' },
      { id: 'luisa_sonza', nome: 'Luísa Sonza' },
      { id: 'anitta', nome: 'Anitta' },
      { id: 'marina_sena', nome: 'Marina Sena' },
      { id: 'iza', nome: 'IZA' },
      { id: 'vitor_kley', nome: 'Vitor Kley' },
      { id: 'melim', nome: 'Melim' },
    ],
  },

  mpb: {
    nome: 'MPB',
    emoji: '🎼',
    arquivoEstrutura: 'generos/mpb.md',
    artistas: [
      { id: 'nenhum', nome: 'Nenhum (estilo livre)' },
      { id: 'marina_sena_mpb', nome: 'Marina Sena' },
      { id: 'anavitoria', nome: 'Anavitória' },
      { id: 'tiago_iorc', nome: 'Tiago Iorc' },
      { id: 'silva', nome: 'Silva' },
      { id: 'liniker', nome: 'Liniker' },
      { id: 'djavan', nome: 'Djavan' },
      { id: 'nando_reis', nome: 'Nando Reis' },
    ],
  },

  evangelico: {
    nome: 'Gospel / Evangélico',
    emoji: '🙌',
    arquivoEstrutura: 'generos/evangelico.md',
    artistas: [
      { id: 'nenhum', nome: 'Nenhum (estilo livre)' },
      { id: 'gabriela_rocha', nome: 'Gabriela Rocha' },
      { id: 'isadora_pompeo', nome: 'Isadora Pompeo' },
      { id: 'aline_barros', nome: 'Aline Barros' },
      { id: 'fernandinho', nome: 'Fernandinho' },
      { id: 'isaias_saad', nome: 'Isaías Saad' },
      { id: 'kemuel', nome: 'Kemuel' },
      { id: 'fernanda_brum', nome: 'Fernanda Brum' },
    ],
  },

  catolico: {
    nome: 'Católico',
    emoji: '✝️',
    arquivoEstrutura: 'generos/catolico.md',
    artistas: [
      { id: 'nenhum', nome: 'Nenhum (estilo livre)' },
      { id: 'frei_gilson', nome: 'Frei Gilson' },
      { id: 'anjos_resgate', nome: 'Anjos de Resgate' },
      { id: 'juninho_cassimiro', nome: 'Juninho Cassimiro' },
      { id: 'fabio_de_melo', nome: 'Padre Fábio de Melo' },
      { id: 'reginaldo_manzotti', nome: 'Padre Reginaldo Manzotti' },
      { id: 'thiago_brado', nome: 'Thiago Brado' },
      { id: 'eros_biondini', nome: 'Eros Biondini' },
    ],
  },
};

// Helper: lista de gêneros para o dropdown
export function listaGeneros() {
  return Object.entries(GENEROS).map(([id, g]) => ({
    id,
    nome: g.nome,
    emoji: g.emoji,
  }));
}

// Helper: artistas de um gênero (para travar o segundo dropdown)
export function artistasDoGenero(generoId) {
  const g = GENEROS[generoId];
  return g ? g.artistas : [{ id: 'nenhum', nome: 'Nenhum (estilo livre)' }];
}
