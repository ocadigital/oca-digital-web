
import { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Clients from '@/components/Clients';
import { useTrackVisit } from '@/lib/formProgress';

// O rodapé vem junto para não aparecer antes das seções.
const HomeAbaixo = lazy(() => import('@/components/HomeAbaixo'));
const Footer = lazy(() => import('@/components/Footer'));

const Index = () => {
  useTrackVisit();
  return (
    <>
      <Helmet>
        <title>Marketing Imobiliário para Imobiliárias | OCA Digital</title>
        <meta name="description" content="Agência de marketing imobiliário em Florianópolis: anúncios, site e CRM com automação, para nenhum lead ficar sem resposta e cada canal virar venda." />
        <meta name="keywords" content="marketing imobiliário, leads imobiliários, automação marketing, diagnóstico estratégico, CRM imobiliário, Florianópolis, Santa Catarina" />
        <meta name="author" content="OCA Digital" />
        <meta property="og:title" content="OCA Digital | Marketing Imobiliário com IA" />
        <meta property="og:description" content="Transforme sua imobiliária em uma máquina de conversão com marketing imobiliário orientado a dados." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.ocadigital.com.br/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="OCA Digital | Marketing Imobiliário com IA" />
        <meta name="twitter:description" content="Transforme sua imobiliária em uma máquina de conversão com marketing imobiliário orientado a dados." />
        <link rel="canonical" href="https://www.ocadigital.com.br/" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Clients />
          <Suspense fallback={<div className="min-h-screen" />}>
            <HomeAbaixo />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default Index;
