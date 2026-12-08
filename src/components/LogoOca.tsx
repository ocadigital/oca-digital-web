/** Logo da OCA Digital: o CSS mostra a versão certa para o fundo (A em areia no escuro, em casca no claro). */
const LogoOca = ({ className = '' }: { className?: string }) => (
  <>
    <img src="/oca-logo-fundo-escuro.svg" alt="OCA Digital" width={398} height={182} className={`logo-fundo-escuro h-11 w-auto ${className}`} />
    <img src="/oca-logo-fundo-claro.svg" alt="OCA Digital" width={398} height={182} className={`logo-fundo-claro h-11 w-auto ${className}`} />
  </>
);

export default LogoOca;
