import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

interface Props {
  /** Usado no id do painel. */
  id: string;
  /** Texto da seta para leitor de tela. */
  rotuloSeta: string;
  /** Link do nome no menu. Recebe a função que fecha o painel. */
  gatilho: (fechar: () => void) => ReactNode;
  children: (fechar: () => void) => ReactNode;
}

/**
 * Item do menu do computador com painel: passar o mouse abre, clicar no nome segue o link.
 * A seta abre pelo teclado e pelo toque; Esc fecha. O painel ocupa a largura do cabeçalho.
 */
const MenuExpansivel = ({ id, rotuloSeta, gatilho, children }: Props) => {
  const [aberto, setAberto] = useState(false);
  const timer = useRef<number>();
  const setaRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  const abrir = () => {
    window.clearTimeout(timer.current);
    setAberto(true);
  };
  const fechar = () => {
    window.clearTimeout(timer.current);
    setAberto(false);
  };
  // pequena folga para o mouse sair um instante sem fechar
  const fecharDepois = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAberto(false), 150);
  };

  useEffect(() => {
    window.clearTimeout(timer.current);
    setAberto(false);
  }, [pathname]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const aoSairDoFoco = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setAberto(false);
  };

  return (
    <div
      className="flex h-16 items-center"
      onPointerEnter={(e) => e.pointerType === 'mouse' && abrir()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && fecharDepois()}
      onBlur={aoSairDoFoco}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && aberto) {
          setAberto(false);
          setaRef.current?.focus();
        }
      }}
    >
      {gatilho(fechar)}
      <button
        ref={setaRef}
        type="button"
        aria-label={rotuloSeta}
        aria-expanded={aberto}
        aria-controls={`menu-${id}`}
        onClick={() => setAberto((v) => !v)}
        className="px-1.5 py-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronDown className={`h-4 w-4 transition-transform ${aberto ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {aberto && (
        <div id={`menu-${id}`} className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-8 top-full">
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto rounded-b-2xl border border-t-0 border-border bg-background p-5 shadow-2xl">
            {children(fechar)}
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuExpansivel;
