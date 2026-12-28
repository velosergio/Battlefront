'use client';

import { useActionState, useState } from 'react';
import { enter } from './actions';

function AccessForm({ register, toggle }: { register: boolean; toggle: () => void }) {
  const [message, submit, pending] = useActionState(enter, '');
  const label = register ? 'Crear cuenta' : 'Iniciar sesión';
  return (
    <form className="access" action={submit}>
      <small>Duelo contra IA</small>
      <h1>Battlefront</h1>
      <p>
        {register
          ? 'Crea una cuenta para dirigir tu ejército.'
          : 'Accede para elegir nación y preparar tu defensa.'}
      </p>
      <input type="hidden" name="mode" value={register ? 'register' : 'login'} />
      <label htmlFor="email">Correo electrónico</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="username"
        required
        maxLength={254}
      />
      <label htmlFor="password">Contraseña</label>
      <input
        id="password"
        name="password"
        type="password"
        minLength={12}
        maxLength={128}
        placeholder="De 12 a 128 caracteres"
        autoComplete={register ? 'new-password' : 'current-password'}
        required
      />
      {message && (
        <p className="text-amber-200" role="alert">
          {message}
        </p>
      )}
      <button type="submit" className="primary" disabled={pending}>
        {pending ? 'Comprobando…' : label}
      </button>
      <button type="button" className="switch" disabled={pending} onClick={toggle}>
        {register ? 'Ya tengo cuenta' : 'Crear cuenta'}
      </button>
      <div className="mt-4 text-center text-sm text-slate-300">Google y Discord · Próximamente</div>
    </form>
  );
}

export default function Access() {
  const [register, setRegister] = useState(false);
  return (
    <main className="lobby">
      <AccessForm
        key={String(register)}
        register={register}
        toggle={() => setRegister(!register)}
      />
    </main>
  );
}
