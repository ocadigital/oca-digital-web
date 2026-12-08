import { Button } from '@/components/ui/button';
import HeroMotion from '@/components/HeroMotion';
import { useParallax } from '@/hooks/use-parallax';
import { abrirWhatsapp } from '@/lib/whatsapp';

const Hero = () => {
  // Parallax leve: o grafismo fica para trás na rolagem, a animação anda um pouco à frente.
  const grafismoRef = useParallax<HTMLDivElement>(0.25);
  const motionRef = useParallax<HTMLDivElement>(-0.1);

  return (
    <section id="inicio" className="fundo-escuro pt-16 relative overflow-hidden bg-background">
      {/* Trama do brand book v2 */}
      <div ref={grafismoRef} className="trama-oca absolute inset-x-0 -top-[15%] -bottom-[15%] pointer-events-none opacity-[0.11]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 lg:py-[clamp(1.5rem,calc(9svh-35px),4rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
                Do anúncio à <span className="text-primary">visita agendada</span>, com número em cada etapa
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                A OCA cuida do anúncio, do site e do CRM da sua imobiliária, com automação para nenhum lead ficar sem resposta
                e um relatório que mostra quanto cada canal vira venda.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-lg px-8 py-4"
                onClick={() => abrirWhatsapp('home')}
              >
                Falar no WhatsApp
              </Button>
            </div>

            <dl className="grid grid-cols-3 gap-4 sm:gap-8 pt-1">
              <div className="text-center">
                <dt className="text-2xl sm:text-3xl font-bold text-primary">173 leads</dt>
                <dd className="text-sm text-muted-foreground">em 1 semana no Sunclub Campeche, a R$ 43 cada</dd>
              </div>
              <div className="text-center">
                <dt className="text-2xl sm:text-3xl font-bold text-primary">2º lugar</dt>
                <dd className="text-sm text-muted-foreground">em vendas no Sunclub entre as imobiliárias do empreendimento</dd>
              </div>
              <div className="text-center">
                <dt className="text-2xl sm:text-3xl font-bold text-primary">300/mês</dt>
                <dd className="text-sm text-muted-foreground">captações de imóveis com o Indicasse, da Brognoli</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div ref={motionRef}>
              <HeroMotion />
            </div>
          </div>
        </div>

      </div>
      <div className="faixa-oca relative" aria-hidden="true" />
    </section>
  );
};

export default Hero;
