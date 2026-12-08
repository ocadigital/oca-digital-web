export type PosicaoOcaOne = 'menu' | 'rodape' | 'home_painel' | 'servico_crm';

/** Link para o site do OCA One. Os UTMs são gravados no lead pelo formulário de lá. */
export const linkOcaOne = (posicao: PosicaoOcaOne) =>
  `https://ocaone.com.br/?utm_source=ocadigital&utm_medium=site&utm_campaign=oca_one&utm_content=${posicao}`;

export const registrarCliqueOcaOne = (posicao: PosicaoOcaOne) => {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: 'oca_one_click', origem: posicao });
};
