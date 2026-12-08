import type { CSSProperties } from 'react';

export type NomeIconeOca =
  | 'arco' | 'canoa' | 'cesto' | 'colar' | 'fogueira' | 'machado' | 'oca' | 'sol' | 'tenda' | 'trilha';

/** Ícone de cada serviço, conforme o brand book v2. */
export const iconeDoServico: Record<string, NomeIconeOca> = {
  'marketing-imobiliario': 'fogueira',
  'sites-para-imobiliarias': 'oca',
  'landing-pages-imobiliarias': 'arco',
  'anuncios-imobiliarios': 'machado',
  'planejamento-de-marketing-imobiliario': 'trilha',
  'marketing-para-lancamentos-imobiliarios': 'sol',
  'consultoria-processos-comerciais': 'tenda',
  'crm-imobiliario': 'cesto',
  'automacao-n8n-imobiliarias': 'colar',
};

interface Props {
  nome: NomeIconeOca;
  /** Com o anel, o mínimo do brand book é 56 px. */
  size?: number;
  className?: string;
}

/** Ícone da marca na cor do texto (máscara sobre currentColor). */
const IconeOca = ({ nome, size = 72, className = '' }: Props) => (
  <span
    className={`icone-oca text-primary ${className}`}
    style={{ width: size, height: size, '--icone': `url(/icones/${nome}.svg)` } as CSSProperties}
    aria-hidden="true"
  />
);

export default IconeOca;
