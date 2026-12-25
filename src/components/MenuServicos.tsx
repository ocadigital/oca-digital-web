import { Link } from 'react-router-dom';
import IconeOca, { iconeDoServico } from '@/components/IconeOca';
import MenuExpansivel from '@/components/MenuExpansivel';
import { menuServicos } from '@/data/menuServicos';

const MenuServicos = () => (
  <MenuExpansivel
    id="servicos"
    rotuloSeta="Mostrar serviços"
    gatilho={(fechar) => (
      <Link to="/servicos" onClick={fechar} className="text-sm pl-3 py-2 rounded-md text-muted-foreground hover:text-foreground transition-colors">
        Serviços
      </Link>
    )}
  >
    {(fechar) => (
      <>
        <ul className="grid grid-cols-3 gap-1">
          {menuServicos.map((s) => (
            <li key={s.slug}>
              <Link
                to={`/servicos/${s.slug}`}
                onClick={fechar}
                className="group flex h-full items-center gap-4 rounded-xl p-3 hover:bg-muted transition-colors"
              >
                <IconeOca nome={iconeDoServico[s.slug]} size={56} className="shrink-0" />
                <span>
                  <span className="block font-semibold text-foreground group-hover:text-primary">{s.nome}</span>
                  <span className="block text-sm text-muted-foreground">{s.resumo}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-border pt-4 px-3">
          <Link to="/servicos" onClick={fechar} className="text-sm font-semibold text-primary hover:underline">
            Ver todos os serviços →
          </Link>
        </div>
      </>
    )}
  </MenuExpansivel>
);

export default MenuServicos;
