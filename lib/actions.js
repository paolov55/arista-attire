'use server';
import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function signIn(formData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get('email')),
    password: String(formData.get('password')),
  });
  if (error) return { error: error.message };
  revalidatePath('/', 'layout');
  redirect('/account');
}

export async function signUp(formData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: String(formData.get('email')),
    password: String(formData.get('password')),
    options: { data: { name: String(formData.get('name') || '') } },
  });
  if (error) return { error: error.message };
  revalidatePath('/', 'layout');
  redirect('/account');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/');
}

export async function updateProfile(formData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not signed in' };
  const name = String(formData.get('name') || '');
  const phone = String(formData.get('phone') || '');
  const { error } = await supabase.from('profiles').upsert({ id: user.id, name, phone, email: user.email });
  if (error) return { error: error.message };
  revalidatePath('/account');
  return { ok: true };
}

export async function resetPassword(formData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not signed in' };
  const password = String(formData.get('password') || '');
  if (password.length < 6) return { error: 'Password must be at least 6 characters' };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: error.message };
  return { ok: true };
}

export async function saveAddresses(addresses) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not signed in' };
  const { error } = await supabase.from('profiles').update({ addresses }).eq('id', user.id);
  if (error) return { error: error.message };
  revalidatePath('/account');
  return { ok: true };
}

export async function placeOrder(items, shipping, payment) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Not signed in' };
  if (!items?.length) return { error: 'Cart is empty' };

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const ship = shipping?.method === 'express' ? 40 : subtotal >= 300 ? 0 : 25;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + ship + tax;
  const order_number = 'AA-' + Math.floor(100000 + Math.random() * 900000);

  const { data: order, error } = await supabase.from('orders').insert({
    user_id: user.id, order_number, status: 'paid',
    subtotal, shipping: ship, tax, total,
    shipping_address: shipping, payment_last4: payment?.last4 ?? '****',
  }).select().single();

  if (error) return { error: error.message };

  await supabase.from('order_items').insert(
    items.map(i => ({
      order_id: order.id, product_id: i.id,
      name: i.name, price: i.price, color: i.color, size: i.size, qty: i.qty,
    }))
  );

  revalidatePath('/account');
  return { ok: true, order };
}
