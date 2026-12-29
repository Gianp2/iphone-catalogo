import { motion } from 'motion/react';
import { ArrowUpRight, BatteryMedium, Check, MessageCircle, Scale, Smartphone } from 'lucide-react';
import { buildWhatsAppProductUrl, formatPriceUSD } from '../config/storeConfig';
import { IPhoneProduct } from '../types/iphone';
import { OptimizedImage } from './OptimizedImage';

interface Props {
  product: IPhoneProduct; index: number; isCompared: boolean; compareLimitReached: boolean;
  onSelect: (product: IPhoneProduct) => void; onToggleCompare: (product: IPhoneProduct) => void;
}

export function ProductCard({product: p, index, isCompared, compareLimitReached, onSelect, onToggleCompare}: Props) {
  return (
    <motion.article initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}}
      transition={{duration:.35,delay:Math.min(index%4*.04,.12)}}
      className={`group min-w-0 flex flex-col overflow-hidden rounded-2xl border bg-white hover:shadow-xl hover:shadow-black/5 transition-shadow ${isCompared?'border-zinc-900 ring-1 ring-zinc-900':'border-zinc-200'}`}>
      <div className="relative bg-[#efefed]">
        <button type="button" onClick={()=>onSelect(p)} aria-label={`Ver ${p.model} ${p.storage}`} className="block w-full">
          {p.images[0] ? <OptimizedImage key={p.images[0].url} src={p.images[0].url} alt={p.images[0].alt} priority={index<2}
            containerClassName="aspect-square sm:aspect-[4/3] w-full" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.035]"/>
          : <div className="aspect-square grid place-items-center"><Smartphone className="text-zinc-400"/></div>}
        </button>
        <div className="absolute top-2 left-2 right-2 flex justify-between gap-1 pointer-events-none">
          <span className="rounded-full bg-white/90 backdrop-blur px-2 py-1 text-[10px] sm:text-xs font-semibold text-zinc-800">{p.condition==='Usado'?'Seminuevo':'Nuevo'}</span>
          <span className={`rounded-full px-2 py-1 text-[10px] sm:text-xs font-medium ${p.availability==='Disponible'?'bg-emerald-50 text-emerald-800':p.availability==='Reservado'?'bg-amber-50 text-amber-800':'bg-zinc-100 text-zinc-600'}`}>{p.availability}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <button onClick={()=>onSelect(p)} className="text-left text-[15px] sm:text-xl leading-tight tracking-tight font-semibold min-h-[2.5em] sm:min-h-0">{p.model}</button>
        <div className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-zinc-600"><span className="w-3 h-3 shrink-0 rounded-full border border-black/15" style={{backgroundColor:p.colorHex}}/><span className="truncate">{p.color}</span></div>
        <div className="mt-2 flex items-center flex-wrap gap-x-2 gap-y-1 text-[11px] sm:text-xs text-zinc-600">
          <span className="font-medium">{p.storage}</span><span className="flex items-center gap-1"><BatteryMedium size={15} className={p.batteryHealth>=85?'text-emerald-700':'text-amber-700'}/>{p.batteryHealth}%</span>
        </div>
        <div className="mt-auto pt-4">
          <div className="border-t border-zinc-100 pt-3"><p className="font-semibold text-lg sm:text-2xl tracking-tight tabular-nums">{formatPriceUSD(p.priceUSD)}</p><p className="text-[10px] sm:text-xs text-zinc-500 mt-1">{p.warrantyMonths ? `${p.warrantyMonths} meses de garantía`:'Consultar garantía'}</p></div>
          <div className="mt-3 flex gap-1.5">
            <button onClick={()=>onSelect(p)} className="min-h-11 flex-1 rounded-xl bg-zinc-950 px-1.5 text-xs font-semibold text-white hover:bg-zinc-800 flex items-center justify-center gap-1">Ver equipo <ArrowUpRight size={13} className="hidden sm:block"/></button>
            <a href={buildWhatsAppProductUrl(p)} target="_blank" rel="noopener noreferrer" className="min-h-11 w-10 sm:w-11 rounded-xl border border-zinc-200 grid place-items-center text-emerald-700 hover:bg-emerald-50" aria-label={`Consultar ${p.model} por WhatsApp`}><MessageCircle size={19}/></a>
          </div>
          <button disabled={!isCompared&&compareLimitReached} aria-pressed={isCompared} onClick={()=>onToggleCompare(p)} className={`mt-1 min-h-10 w-full flex items-center justify-center gap-1.5 text-xs font-medium rounded-lg disabled:opacity-35 ${isCompared?'text-zinc-900 bg-zinc-100':'text-zinc-500 hover:bg-zinc-50'}`}>{isCompared?<Check size={14}/>:<Scale size={14}/>} {isCompared?'Seleccionado':'Comparar'}</button>
        </div>
      </div>
    </motion.article>
  );
}
