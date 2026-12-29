import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../data/catalogStore';

export function AdminLogin({brand, checking, error:accessError}:{brand:string;checking:boolean;error:string}) {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [show,setShow]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const submit=async(e:FormEvent)=>{
    e.preventDefault();if(!auth||busy)return;
    setBusy(true);setError('');setNotice('');
    try{await signInWithEmailAndPassword(auth,email.trim(),password);setPassword('');}
    catch{setError('No pudimos iniciar sesión. Verificá tus credenciales.');}
    finally{setBusy(false);}
  };
  const reset=async()=>{
    if(!auth||busy)return;
    if(!email.trim()||!/^\S+@\S+\.\S+$/.test(email.trim())){setError('Ingresá tu correo para recuperar la contraseña.');return;}
    setBusy(true);setError('');setNotice('');
    try{await sendPasswordResetEmail(auth,email.trim(),{url:window.location.origin+"/#admin"});setNotice('Si la cuenta existe, recibirás un correo para crear una nueva contraseña.');}
    catch{setError('No se pudo solicitar la recuperación. Intentá nuevamente.');}
    finally{setBusy(false);}
  };
  return <main className="min-h-[100dvh] bg-[#f5f5f7] text-zinc-950 lg:grid lg:grid-cols-[.85fr_1fr]">
    <div className="hidden lg:flex min-h-screen flex-col justify-between bg-[#18181b] p-12 xl:p-16 text-white">
      <a href="#inicio" className="text-2xl font-semibold tracking-[-.04em]">{brand}</a>
      <div className="max-w-sm"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 mb-6"><ShieldCheck size={28} strokeWidth={1.5}/></div><h2 className="font-display text-5xl font-semibold leading-tight tracking-[-.045em]">Tu catálogo,<br/>bajo control.</h2><p className="mt-5 text-zinc-400 leading-relaxed">Gestioná tus equipos, precios y disponibilidad desde un único lugar.</p></div>
      <a href="#inicio" className="inline-flex items-center gap-2 text-sm text-zinc-300"><ArrowLeft size={18}/> Volver al catálogo</a>
    </div>
    <div className="min-h-[100dvh] flex flex-col px-5 py-7 sm:px-10 lg:justify-center">
      <a href="#inicio" className="inline-flex items-center gap-2 text-sm text-zinc-600 lg:hidden"><ArrowLeft size={18}/> Volver al catálogo</a>
      <div className="mx-auto w-full max-w-md my-auto py-8">
        <div className="mb-7"><p className="text-lg font-semibold tracking-tight">{brand}</p><h1 className="mt-5 font-display text-3xl font-semibold tracking-[-.035em] sm:text-4xl">Iniciar sesión</h1><p className="mt-2 text-sm text-zinc-500">Acceso exclusivo para administradores.</p></div>
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7">
        {checking?<p role="status" className="text-sm text-zinc-500">Verificando sesión...</p>:<form className="grid gap-4" onSubmit={submit}>
          {!auth&&<p role="status" className="rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">El acceso seguro aún no está configurado. La administración permanece bloqueada.</p>}
          {(error||accessError)&&<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error||accessError}</p>}
          {notice&&<p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}
          <label className="admin-field">Correo electrónico<div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18}/><input required type="email" autoComplete="username" placeholder="nombre@correo.com" className="!pl-10" value={email} onChange={e=>setEmail(e.target.value)} disabled={!auth||busy}/></div></label>
          <label className="admin-field">Contraseña<div className="relative"><LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18}/><input required type={show?'text':'password'} autoComplete="current-password" className="!pl-10 !pr-12" placeholder="Tu contraseña" value={password} onChange={e=>setPassword(e.target.value)} disabled={!auth||busy}/><button type="button" aria-label={show?'Ocultar contraseña':'Mostrar contraseña'} onClick={()=>setShow(!show)} className="absolute right-1 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center text-zinc-500">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
          <button type="button" onClick={reset} disabled={!auth||busy} className="justify-self-end text-sm font-medium text-zinc-600 hover:text-zinc-950 disabled:opacity-40">¿Olvidaste tu contraseña?</button>
          <button disabled={!auth||busy} className="min-h-12 rounded-xl bg-zinc-950 font-semibold text-white hover:bg-zinc-800 disabled:opacity-40">{busy?'Un momento...':'Ingresar'}</button>
          {auth?.currentUser&&<button type="button" onClick={()=>void signOut(auth!)} className="text-sm text-zinc-500">Cerrar sesión actual</button>}
        </form>}
        </div>
      </div>
    </div>
  </main>;
}
