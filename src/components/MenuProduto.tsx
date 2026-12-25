import { ArrowUpRight, LayoutGrid, Radar, Share2, Users, type LucideIcon } from 'lucide-react';
import MenuExpansivel from '@/components/MenuExpansivel';
import { OcaOneLink, OcaOneLogo } from '@/components/OcaOne';
import type { ModuloOcaOne } from '@/lib/ocaOne';

const modulos: { id: ModuloOcaOne; nome: string; resumo: string; Icone: LucideIcon }[] = [
  { id: 'crm', nome: 'CRM', resumo: 'Leads, negócios e atividades da equipe', Icone: Users },
  { id: 'radar', nome: 'Radar', resumo: 'Captação de imóveis e dados de mercado', Icone: Radar },
  { id: 'vitrine', nome: 'Vitrine', resumo: 'Pauta de imóveis, site e portais', Icone: LayoutGrid },
  { id: 'conecta', nome: 'Conecta', resumo: 'Seleção de imóveis por link para o cliente', Icone: Share2 },
];

/** "Produto" no menu: o OCA One e os seus módulos, com link para a página de cada um. */
const MenuProduto = () => (
  <MenuExpansivel
    id="produto"
    rotuloSeta="Mostrar os módulos do OCA One"
    gatilho={(fechar) => (
      <OcaOneLink posicao="menu" onClick={fechar} className="text-sm pl-3 py-2 rounded-md text-muted-foreground hover:text-foreground transition-colors">
        Produto
      </OcaOneLink>
    )}
  >
    {(fechar) => (
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6">
        <div className="flex flex-col items-start border-r border-border p-3 pr-6">
          <OcaOneLogo />
          <p className="mt-4 mb-5 text-sm text-muted-foreground">
            O nosso sistema para imobiliárias, da captação ao fechamento.
          </p>
          <OcaOneLink posicao="menu" onClick={fechar} className="mt-auto inline-flex items-center text-sm font-semibold text-primary hover:underline">
            Conhecer o OCA One
            <ArrowUpRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </OcaOneLink>
        </div>
        <ul className="grid grid-cols-2 gap-1">
          {modulos.map(({ id, nome, resumo, Icone }) => (
            <li key={id}>
              <OcaOneLink
                posicao="menu"
                modulo={id}
                onClick={fechar}
                className="group flex h-full items-center gap-4 rounded-xl p-3 hover:bg-muted transition-colors"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/50 text-primary">
                  <Icone className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-foreground group-hover:text-primary">{nome}</span>
                  <span className="block text-sm text-muted-foreground">{resumo}</span>
                </span>
              </OcaOneLink>
            </li>
          ))}
        </ul>
      </div>
    )}
  </MenuExpansivel>
);

export default MenuProduto;
