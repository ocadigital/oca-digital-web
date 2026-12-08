import LogoOca from '@/components/LogoOca';
import { useParallax } from '@/hooks/use-parallax';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { OcaOneLink } from '@/components/OcaOne';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const grafismoRef = useParallax<HTMLDivElement>(0.2);

  const navigateToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  return (
    <footer className="fundo-escuro relative overflow-hidden bg-background text-foreground">
      <div className="faixa-oca relative" aria-hidden="true" />
      {/* Trama do brand book v2 */}
      <div ref={grafismoRef} className="trama-oca absolute inset-x-0 -top-[20%] -bottom-[20%] pointer-events-none opacity-[0.08]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <LogoOca className="!h-14 mb-4" />
            <p className="text-muted-foreground mb-4 max-w-md">
              Especialistas em marketing imobiliário que combinam estratégia, dados e automação 
              para transformar sua operação em uma máquina de conversão.
            </p>
            <div className="text-muted-foreground space-y-2">
              <div>📱 (48) 99679-0700</div>
              <div>
                ✉️ <a href="mailto:anderson@ocadigital.com.br" className="hover:text-primary transition-colors">anderson@ocadigital.com.br</a>
              </div>
              <div>📍 Florianópolis, SC (atendimento nacional)</div>
            </div>
            <div className="flex items-center space-x-4 mt-4">
              <a
                href="https://www.facebook.com/ocadigitalfloripa"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da OCA Digital"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook size={24} aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/ocadigital.marketing/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da OCA Digital"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram size={24} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/company/941540/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn da OCA Digital"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={24} aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com/@ocadigital-marketing"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube da OCA Digital"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Youtube size={24} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-foreground">Serviços</h3>
            <ul className="space-y-2 text-muted-foreground">
              {[
                ['marketing-imobiliario', 'Marketing Imobiliário'],
                ['sites-para-imobiliarias', 'Sites para Imobiliárias'],
                ['landing-pages-imobiliarias', 'Landing Pages'],
                ['anuncios-imobiliarios', 'Anúncios no Google, Meta e IA'],
                ['crm-imobiliario', 'CRM Imobiliário'],
                ['consultoria-processos-comerciais', 'Processos Comerciais'],
                ['automacao-n8n-imobiliarias', 'Automação com n8n'],
                ['marketing-para-lancamentos-imobiliarios', 'Lançamentos'],
                ['planejamento-de-marketing-imobiliario', 'Planejamento de Marketing'],
              ].map(([slug, nome]) => (
                <li key={slug}><Link to={`/servicos/${slug}`} className="hover:text-primary transition-colors">{nome}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-foreground">Sistema</h3>
            <ul className="space-y-2 text-muted-foreground mb-8">
              <li><OcaOneLink posicao="rodape" className="hover:text-primary transition-colors">OCA One para imobiliárias</OcaOneLink></li>
            </ul>
            <h3 className="font-bold mb-4 text-foreground">Conteúdo</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link to="/cases" className="hover:text-primary transition-colors">Cases</Link></li>
              <li><Link to="/teste-maturidade" className="hover:text-primary transition-colors">Teste de Maturidade</Link></li>
              <li><button onClick={() => navigateToSection('contato')} className="hover:text-primary transition-colors">Consultoria Gratuita</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-muted-foreground text-sm">
              © 2026 OCA Digital. Todos os direitos reservados. CNPJ: 27.010.924/0001-25
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/politica-de-privacidade" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Política de Privacidade
              </a>
              <a href="/termos-de-uso" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Termos de Uso
              </a>
              <a href="/admin/login" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Admin
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
