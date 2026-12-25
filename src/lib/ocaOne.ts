export type PosicaoOcaOne = 'menu' | 'rodape' | 'home_painel' | 'servico_crm';
export type ModuloOcaOne = 'crm' | 'radar' | 'vitrine' | 'conecta';

/** Link para o site do OCA One. Os UTMs são gravados no lead pelo formulário de lá. */
export const linkOcaOne = (posicao: PosicaoOcaOne, modulo?: ModuloOcaOne) =>
  `https://ocaone.com.br/${modulo ?? ''}?utm_source=ocadigital&utm_medium=site&utm_campaign=oca_one&utm_content=${posicao}${modulo ? `_${modulo}` : ''}`;

export const registrarCliqueOcaOne = (posicao: PosicaoOcaOne, modulo?: ModuloOcaOne) => {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: 'oca_one_click', origem: posicao, ...(modulo && { modulo }) });
};
