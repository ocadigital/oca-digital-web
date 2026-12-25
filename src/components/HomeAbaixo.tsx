import Services from '@/components/Services';
import ProcessoLead from '@/components/ProcessoLead';
import CrmPreview from '@/components/CrmPreview';
import DiagnosticSection from '@/components/DiagnosticSection';
import MaturityTestCta from '@/components/MaturityTestCta';
import Founder from '@/components/Founder';
import Testimonials from '@/components/Testimonials';
import FeaturedCases from '@/components/FeaturedCases';
import Blog from '@/components/Blog';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';

/** Tudo que fica abaixo da primeira tela da home, num arquivo à parte para o topo aparecer antes. */
const HomeAbaixo = () => (
  <>
    <Services />
    <ProcessoLead />
    <CrmPreview />
    <DiagnosticSection />
    <MaturityTestCta />
    <Founder />
    <Testimonials />
    <FeaturedCases />
    <Blog />
    <FAQ />
    <Contact />
  </>
);

export default HomeAbaixo;
