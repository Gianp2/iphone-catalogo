import { IPhoneAvailability } from '../types/iphone';

export function AvailabilityBadge({value,dark=false}:{value:IPhoneAvailability;dark?:boolean}){
 const colors=dark?{
  'Disponible':'bg-emerald-400/10 text-emerald-300',
  'Sin stock':'bg-white/10 text-zinc-300',
  'Por pedido':'bg-amber-400/10 text-amber-200',
 }:{
  'Disponible':'bg-emerald-50 text-emerald-800',
  'Sin stock':'bg-zinc-100 text-zinc-600',
  'Por pedido':'bg-amber-50 text-amber-800',
 };
 return <span className={`inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[10px] sm:text-xs font-semibold ${colors[value]}`}><span className="h-1.5 w-1.5 rounded-full bg-current shrink-0" aria-hidden="true"/>{value}</span>;
}
