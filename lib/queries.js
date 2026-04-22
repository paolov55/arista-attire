import { createClient } from '@/lib/supabase/server';
import { PRODUCTS } from '@/lib/data';

async function getSupabase() {
  try { return await createClient(); } catch { return null; }
}

export async function getProducts(category) {
  const supabase = await getSupabase();
  if (supabase) {
    try {
      let q = supabase.from('products').select('*').order('created_at', { ascending: false });
      if (category) q = q.eq('category', category);
      const { data } = await q;
      if (data?.length) return data;
    } catch {}
  }
  return category ? PRODUCTS.filter(p => p.category === category) : PRODUCTS;
}

export async function getProduct(slug) {
  const supabase = await getSupabase();
  if (supabase) {
    try {
      const { data } = await supabase.from('products').select('*').eq('slug', slug).maybeSingle();
      if (data) return data;
    } catch {}
  }
  return PRODUCTS.find(p => p.slug === slug || p.id === slug) ?? null;
}

export async function getFeatured(limit = 4) {
  const supabase = await getSupabase();
  if (supabase) {
    try {
      const { data } = await supabase.from('products').select('*').eq('featured', true).limit(limit);
      if (data?.length) return data;
    } catch {}
  }
  return PRODUCTS.filter(p => p.featured).slice(0, limit);
}

export async function getUser() {
  const supabase = await getSupabase();
  if (!supabase) return null;
  try {
    const { data: { user } } = await supabase.auth.getUser();
    return user ?? null;
  } catch { return null; }
}

export async function getProfile(userId) {
  const supabase = await getSupabase();
  if (!supabase) return null;
  try {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    return data ?? null;
  } catch { return null; }
}

export async function getUserOrders(userId) {
  const supabase = await getSupabase();
  if (!supabase) return [];
  try {
    const { data } = await supabase.from('orders').select('*, order_items(*)').eq('user_id', userId).order('created_at', { ascending: false });
    return data ?? [];
  } catch { return []; }
}
