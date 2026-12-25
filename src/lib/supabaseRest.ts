// Acesso leve ao banco para as páginas públicas: chama a API REST direto, sem carregar a
// biblioteca inteira do Supabase na primeira visita. Mesma chave pública do client.ts.
const URL_BASE = 'https://ujhyhsplcdppmutsvmrv.supabase.co/rest/v1';
const CHAVE =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVqaHloc3BsY2RwcG11dHN2bXJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk1MTQ3MzksImV4cCI6MjA2NTA5MDczOX0.FdXOL9-_fRjfsh228vc57ntqMn2j41XnTbppq8vO4FQ';
const headers = { apikey: CHAVE, Authorization: `Bearer ${CHAVE}`, 'Content-Type': 'application/json' };

/** keepalive: o pedido termina mesmo se a pessoa sair da página (ex.: clique no WhatsApp). */
export const rpc = async (fn: string, args: Record<string, unknown>): Promise<{ data: unknown; error: { message: string } | null }> => {
  const res = await fetch(`${URL_BASE}/rpc/${fn}`, { method: 'POST', headers, body: JSON.stringify(args), keepalive: true });
  const texto = await res.text();
  if (!res.ok) return { data: null, error: { message: texto || String(res.status) } };
  return { data: texto ? JSON.parse(texto) : null, error: null };
};

export const buscar = async <T,>(tabelaEFiltros: string): Promise<T[]> => {
  const res = await fetch(`${URL_BASE}/${tabelaEFiltros}`, { headers });
  if (!res.ok) throw new Error(`Falha ao buscar: ${res.status}`);
  return res.json();
};

/** Biblioteca completa, só na hora de usar (envio de formulário). */
export const carregarSupabase = () => import('@/integrations/supabase/client').then((m) => m.supabase);
