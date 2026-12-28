import { auth } from '../server/auth';
import { logout } from './actions';
import Access from './Access';
import GameClient from './GameClient';

export default async function Page() {
  const session = await auth();
  if (!session?.user?.email) return <Access />;
  return (
    <GameClient>
      <form action={logout} className="account flex items-center gap-3 text-sm">
        <span className="hidden max-w-56 truncate sm:block">{session.user.email}</span>
        <button type="submit">Cerrar sesión</button>
      </form>
    </GameClient>
  );
}
