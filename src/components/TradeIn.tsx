import { useState } from 'react';
import { ArrowLeft, ArrowLeftRight, MessageCircle, Smartphone, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppGeneralUrl, STORE_CONFIG } from '../config/storeConfig';
import { HERO_MEDIA } from '../data/iphones';
import { IPhoneProduct } from '../types/iphone';

export function TradeIn({ products }: { products: IPhoneProduct[] }) {
  const [form, setForm] = useState({ model: '', storage: '128 GB', battery: '', condition: 'Buen estado', target: '', notes: '' });
  const field = (key: keyof typeof form, value: string) => setForm(current => ({ ...current, [key]: value }));
  const targets = products.filter(product => product.availability !== 'Sin stock');
  return (
    <main id="canje" className="min-h-[100dvh] bg-[#f5f5f7] text-zinc-950">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#catalogo" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-950"><ArrowLeft size={18} /> Volver al catálogo</a>
          <a href="#inicio" className="font-display text-xl font-semibold tracking-tight">{STORE_CONFIG.brandWordmark}</a>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-4 px-4 py-5 sm:gap-7 sm:px-6 sm:py-10 lg:grid-cols-[.9fr_1.1fr] lg:py-14">
        <div className="overflow-hidden rounded-[1.75rem] bg-[#151518] text-white">
          <div className="p-6 sm:p-9">
            <div className="mb-5 flex items-center gap-2.5 text-sm font-medium text-zinc-300"><span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10"><ArrowLeftRight size={18} /></span> Plan canje</div>
            <h1 className="font-display text-[2.2rem] font-semibold leading-[1.06] tracking-[-.045em] sm:text-5xl">Tu próximo iPhone,<br className="hidden sm:block" /> más cerca.</h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400 sm:text-base">Entregá tu equipo actual como parte de pago y consultá cuánto podemos reconocer por él.</p>
            <div className="mt-6 grid gap-3 text-sm text-zinc-200">
              <p className="flex items-center gap-3"><Smartphone size={17} className="shrink-0 text-zinc-400" /> Elegí el equipo que querés</p>
              <p className="flex items-center gap-3"><CheckCircle2 size={17} className="shrink-0 text-zinc-400" /> Recibí una evaluación personalizada</p>
            </div>
          </div>
          <div className="relative hidden h-52 overflow-hidden border-t border-white/10 lg:block xl:h-64">
            <img src={HERO_MEDIA.image} alt={HERO_MEDIA.alt} className="h-full w-full object-cover object-center" loading="lazy" />
          </div>
        </div>

        <form className="grid min-w-0 gap-5 rounded-[1.75rem] border border-zinc-200/90 bg-white p-5 shadow-[0_10px_40px_-30px_#18181b33] sm:p-8" onSubmit={event => {
          event.preventDefault();
          if (!form.model.trim()) return;
          const msg = `Hola, quiero consultar por el plan canje.\nMi equipo: ${form.model.trim()}\nCapacidad: ${form.storage}\nBatería: ${form.battery || 'Sin verificar'}${form.battery ? '%' : ''}\nEstado: ${form.condition}\nQuiero: ${form.target || 'Recibir asesoramiento'}\nDetalles: ${form.notes.trim() || 'Sin observaciones'}\n¿Me podrían cotizar el canje?`;
          window.open(buildWhatsAppGeneralUrl(msg), '_blank', 'noopener,noreferrer');
        }}>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Solicitá tu canje</h2>
            <p className="mt-1 text-sm text-zinc-500">Completá los datos de tu equipo.</p>
          </div>
          <fieldset className="grid min-w-0 gap-3">
            <legend className="mb-3 text-sm font-semibold text-zinc-900">Tu equipo actual</legend>
            <label className="trade-label">Modelo<input required maxLength={80} value={form.model} onChange={e => field('model', e.target.value)} placeholder="Ej. iPhone 13 Pro" /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="trade-label">Capacidad<select value={form.storage} onChange={e => field('storage', e.target.value)}>{['64 GB', '128 GB', '256 GB', '512 GB', '1 TB', '2 TB', 'Otra'].map(value => <option key={value}>{value}</option>)}</select></label>
              <label className="trade-label">Batería (%)<input type="number" min="0" max="100" value={form.battery} placeholder="Opcional" onChange={e => field('battery', e.target.value)} /></label>
            </div>
            <label className="trade-label">Estado del equipo<select value={form.condition} onChange={e => field('condition', e.target.value)}>{['Como nuevo', 'Buen estado', 'Marcas de uso', 'Pantalla o carcasa dañada', 'No funciona'].map(value => <option key={value}>{value}</option>)}</select></label>
          </fieldset>
          <fieldset className="grid min-w-0 gap-3 border-t border-zinc-100 pt-5">
            <legend className="float-left mb-3 w-full text-sm font-semibold text-zinc-900">Tu próximo iPhone</legend>
            <label className="trade-label clear-both">Equipo que te interesa<select value={form.target} onChange={e => field('target', e.target.value)}><option value="">Necesito asesoramiento</option>{targets.map(product => <option key={product.id} value={`${product.model} ${product.storage} · ${product.color} (${product.availability})`}>{product.model} · {product.storage} · {product.color}{product.availability === 'Por pedido' ? ' · Por pedido' : ''}</option>)}</select></label>
            <label className="trade-label">Observaciones (opcional)<textarea maxLength={500} value={form.notes} onChange={e => field('notes', e.target.value)} placeholder="Detalles del estado o accesorios incluidos" rows={2} /></label>
          </fieldset>
          <button type="submit" className="flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"><MessageCircle size={19} /> Consultar por WhatsApp <ArrowUpRight size={16} className="ml-auto text-zinc-400 sm:ml-1" /></button>
          <p className="text-center text-xs leading-relaxed text-zinc-500">La cotización final está sujeta a revisión del equipo.</p>
          {!STORE_CONFIG.whatsappNumber && <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">Modo demostrativo: todavía no hay un número comercial configurado.</p>}
        </form>
      </div>
    </main>
  );
}
