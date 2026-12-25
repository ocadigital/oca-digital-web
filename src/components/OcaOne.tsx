import type { AnchorHTMLAttributes } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { linkOcaOne, registrarCliqueOcaOne, type ModuloOcaOne, type PosicaoOcaOne } from '@/lib/ocaOne';

interface OcaOneLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  posicao: PosicaoOcaOne;
  /** Vai direto para a página do módulo. */
  modulo?: ModuloOcaOne;
}

/** Link para ocaone.com.br em nova aba, com a posição identificada. */
export const OcaOneLink = ({ posicao, modulo, onClick, children, ...props }: OcaOneLinkProps) => (
  <a
    {...props}
    href={linkOcaOne(posicao, modulo)}
    target="_blank"
    rel="noopener"
    onClick={(e) => {
      registrarCliqueOcaOne(posicao, modulo);
      onClick?.(e);
    }}
  >
    {children}
  </a>
);

export const OcaOneLogo = ({ className = '' }: { className?: string }) => (
  <>
    <img src="/oca-one-logo-branco.svg" alt="OCA One" width={400} height={96} className={`logo-fundo-escuro h-10 w-auto ${className}`} />
    <img src="/oca-one-logo-principal.svg" alt="OCA One" width={400} height={96} className={`logo-fundo-claro h-10 w-auto ${className}`} />
  </>
);

export const OcaOneBotao = ({ posicao }: { posicao: PosicaoOcaOne }) => (
  <Button asChild size="lg" className="font-semibold">
    <OcaOneLink posicao={posicao}>
      Conhecer o OCA One
      <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
    </OcaOneLink>
  </Button>
);

/** Bloco da página de serviço de CRM. */
export const OcaOneBloco = () => (
  <Card className="p-8 mb-14 border-primary/30 bg-primary/5">
    <OcaOneLogo className="mb-5" />
    <h2 className="text-2xl font-bold text-foreground mb-3">OCA One, o nosso sistema para imobiliárias</h2>
    <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">
      Para quem vai começar com um CRM novo, trabalhamos com o OCA One. O lead chega com a origem registrada, vai para um
      corretor e o gestor acompanha cada negócio pelo funil. Se você já usa outro CRM e quer manter, fazemos a integração
      com ele.
    </p>
    <OcaOneBotao posicao="servico_crm" />
  </Card>
);
