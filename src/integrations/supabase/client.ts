import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://altqnqmdfezqfbudgajg.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFsdHFucW1kZmV6cWZidWRnYWpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg0Mzc1OTcsImV4cCI6MjEwNDAxMzU5N30.CvlFbFtlMygUcm8byGA4tVD84CGCZR-9RCuLU3oXqZc";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Empresa cujos posts aparecem no blog (tabela companies do painel GV5 Insight). Um lugar só.
const SLUG_EMPRESA = "gv5";

export interface Post {
  id: string;
  company_id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  cover_image?: string;
  published_at?: string;
  updated_at?: string;
  status: string;
  category?: string;
}

// A capa fica no banco em Base64 (dezenas a centenas de KB por post). Ela nunca é lida aqui: o site aponta para
// a rota pública de imagem do painel, que tem cache longo. Link externo continua o link.
const URL_PAINEL = "https://gv5-insight.vercel.app";
const COLUNAS_LISTA = "id, company_id, title, slug, excerpt, status, published_at, updated_at, companies!inner(slug)";

/** Capa de cada post publicado, sem baixar imagem: rota do painel (Base64) ou o link externo. */
async function capasDosPosts(ids: string[]): Promise<Map<string, string | null>> {
  const capas = new Map<string, string | null>();
  if (ids.length === 0) return capas;
  const [embutidas, externas] = await Promise.all([
    supabase.from("posts").select("id").in("id", ids).like("cover_image", "data:%"),
    supabase.from("posts").select("id, cover_image").in("id", ids).not("cover_image", "is", null).not("cover_image", "like", "data:%"),
  ]);
  for (const linha of embutidas.data ?? []) capas.set(linha.id, null);
  for (const linha of externas.data ?? []) capas.set(linha.id, linha.cover_image);
  return capas;
}

async function comCapas(posts: Post[]): Promise<Post[]> {
  const capas = await capasDosPosts(posts.map((p) => p.id));
  return posts.map((p) => {
    if (!capas.has(p.id)) return p;
    const externa = capas.get(p.id);
    return { ...p, cover_image: externa ?? `${URL_PAINEL}/api/imagens/blog/${p.id}?v=${encodeURIComponent(p.updated_at ?? "")}` };
  });
}

// Busca defensiva dos posts da empresa 'gv5'. A lista não traz o texto dos artigos.
export async function buscarPostsEmpresa(): Promise<Post[]> {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select(COLUNAS_LISTA)
      .eq("companies.slug", SLUG_EMPRESA)
      .eq("companies.status", "active")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error || !data) {
      console.warn("Erro ao buscar publicações:", error?.message);
      return [];
    }

    return await comCapas(data.map((p) => ({ ...p, content: "" }) as unknown as Post));
  } catch (err) {
    console.error("Falha defensiva ao consultar posts do blog:", err);
    return [];
  }
}

// Busca defensiva de post individual pelo slug
export async function buscarPostPorSlug(slug: string): Promise<Post | null> {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select(`content, ${COLUNAS_LISTA}`)
      .eq("companies.slug", SLUG_EMPRESA)
      .eq("companies.status", "active")
      .eq("slug", slug)
      .eq("status", "published")
      .single();

    if (error || !data) return null;

    const [post] = await comCapas([data as unknown as Post]);
    return post;
  } catch (err) {
    console.error("Falha defensiva ao consultar post por slug:", err);
    return null;
  }
}
