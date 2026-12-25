// Lista curta para o menu do topo. Fica separada de servicos.ts para o menu não carregar
// o conteúdo completo das páginas. Ao criar ou renomear um serviço, atualize aqui também.
export const menuServicos: { slug: string; nome: string; resumo: string }[] = [
  { slug: 'marketing-imobiliario', nome: 'Marketing Imobiliário', resumo: 'Visão geral, do anúncio à visita' },
  { slug: 'sites-para-imobiliarias', nome: 'Sites para Imobiliárias', resumo: 'Site que aparece no Google e gera contato' },
  { slug: 'landing-pages-imobiliarias', nome: 'Landing Pages', resumo: 'Página de campanha ou empreendimento' },
  { slug: 'anuncios-imobiliarios', nome: 'Anúncios', resumo: 'Google, Meta e respostas de IA' },
  { slug: 'marketing-para-lancamentos-imobiliarios', nome: 'Lançamentos', resumo: 'Do pré-lançamento às vendas' },
  { slug: 'planejamento-de-marketing-imobiliario', nome: 'Planejamento de Marketing', resumo: 'Plano de 12 meses para o seu time' },
  { slug: 'crm-imobiliario', nome: 'CRM Imobiliário', resumo: 'Cada lead com origem e responsável' },
  { slug: 'consultoria-processos-comerciais', nome: 'Processos Comerciais', resumo: 'Atendimento com regra e prazo' },
  { slug: 'automacao-n8n-imobiliarias', nome: 'Automações com n8n', resumo: 'Sistemas conectados, sem trabalho manual' },
];
