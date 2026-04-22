import { redirect } from 'next/navigation';
import { getUser, getUserOrders, getProfile } from '@/lib/queries';
import { PRODUCTS } from '@/lib/data';
import AccountTabs from '@/components/AccountTabs';

export const metadata = { title: 'My Account — Arista Attire' };

export default async function AccountPage() {
  const user = await getUser();
  if (!user) redirect('/login');

  const [orders, profile] = await Promise.all([
    getUserOrders(user.id),
    getProfile(user.id),
  ]);

  const name = profile?.name || user.user_metadata?.name || user.email.split('@')[0];

  return (
    <div className="account">
      <div className="acc-head">
        <div className="acc-head-inner">
          <span className="eyebrow">My Account</span>
          <h1>{name}</h1>
          <p>{user.email} · Member since {new Date(user.created_at).getFullYear()}</p>
        </div>
      </div>
      <AccountTabs user={user} profile={profile} orders={orders} products={PRODUCTS} />
    </div>
  );
}
