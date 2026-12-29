import { useState } from 'react';
import { ArrowLeftRight, MessageCircle, Smartphone, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppGeneralUrl, STORE_CONFIG } from '../config/storeConfig';
import { IPhoneProduct } from '../types/iphone';
export function TradeIn({products}:{products:IPhoneProduct[]}){
 const [form,setForm]=useState({model:'',storage:'128 GB',battery:'',condition:'Buen estado',target:'',notes:''});
 const field=(k:keyof typeof form,v:string)=>setForm(s=>({...s,[k]:v}));
 return <section id="canje" className="scroll-mt-16 bg-[#111114] py-14 sm:py-20 text-white"><div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-2 gap-9 items-center">
 <div><span className="inline-flex p-3 bg-white/10 rounded-2xl mb-5"><ArrowLeftRight size={26}/></span><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">Tu próximo iPhone,<br/>más cerca.</h2><p className="mt-4 text-zinc-400 max-w-md">Entregá tu equipo actual como parte de pago. Contanos cómo está y consultá cuánto podemos reconocer por él.</p><div className="mt-6 space-y-3 text-sm text-zinc-300"><p className="flex gap-2 items-center"><Smartphone size={18}/> Elegí el equipo que querés</p><p className="flex gap-2 items-center"><CheckCircle2 size={18}/> Recibí una evaluación personalizada</p><p className="text-xs text-zinc-400">La cotización final está sujeta a revisión. No es un presupuesto automático.</p></div></div>
 <form className="rounded-3xl border border-white/10 bg-[#1b1b1f] p-5 sm:p-7 grid gap-4" onSubmit={e=>{e.preventDefault();const msg=`Hola, quiero consultar por el plan canje.\nMi equipo: ${form.model}\nCapacidad: ${form.storage}\nBatería: ${form.battery||'Sin verificar'}${form.battery?'%':''}\nEstado: ${form.condition}\nQuiero: ${form.target||'Recibir asesoramiento'}\nDetalles: ${form.notes||'Sin observaciones'}\n¿Me podrían cotizar el canje?`;window.open(buildWhatsAppGeneralUrl(msg),'_blank','noopener,noreferrer');}}>
 <h3 className="text-xl font-semibold">Solicitar canje</h3>
 <label className="trade-label">Modelo actual<input required maxLength={80} value={form.model} onChange={e=>field('model',e.target.value)} placeholder="Ej. iPhone 13 Pro"/></label>
 <div className="grid grid-cols-2 gap-3"><label className="trade-label">Capacidad<select value={form.storage} onChange={e=>field('storage',e.target.value)}>{['64 GB','128 GB','256 GB','512 GB','1 TB','2 TB','Otra'].map(v=><option key={v}>{v}</option>)}</select></label><label className="trade-label">Batería (%)<input type="number" min="0" max="100" value={form.battery} placeholder="Opcional" onChange={e=>field('battery',e.target.value)}/></label></div>
 <label className="trade-label">Estado del equipo<select value={form.condition} onChange={e=>field('condition',e.target.value)}>{['Como nuevo','Buen estado','Marcas de uso','Pantalla o carcasa dañada','No funciona'].map(v=><option key={v}>{v}</option>)}</select></label>
 <label className="trade-label">Equipo que te interesa<select value={form.target} onChange={e=>field('target',e.target.value)}><option value="">Necesito asesoramiento</option>{products.filter(p=>p.availability==='Disponible').map(p=><option key={p.id} value={`${p.model} ${p.storage} · ${p.color}`}>{p.model} · {p.storage} · {p.color}</option>)}</select></label>
 <label className="trade-label">Observaciones (opcional)<textarea maxLength={500} value={form.notes} onChange={e=>field('notes',e.target.value)} placeholder="Detalles del estado o accesorios incluidos" rows={2}/></label>
 <button className="rounded-xl bg-white text-zinc-950 font-semibold min-h-12 flex items-center justify-center gap-2"><MessageCircle size={19}/> Consultar por WhatsApp</button>
 {!STORE_CONFIG.whatsappNumber&&<p className="text-xs text-zinc-400">Modo demostrativo: todavía no hay un número comercial configurado.</p>}
 </form></div></section>;
}
