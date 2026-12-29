import { useCallback, useEffect, useMemo, useState, lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowLeftRight } from 'lucide-react';
import { CatalogSection } from './components/CatalogSection';
import { CompareFloatingModal } from './components/CompareFloatingModal';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TradeIn } from './components/TradeIn';
import { cloudEnabled, initialProducts, initialSettings, subscribeCatalog } from './data/catalogStore';
import { applyStoreSettings } from './config/storeConfig';
import { IPhoneProduct } from './types/iphone';
const AdminPanel=lazy(()=>import('./components/AdminPanel').then(m=>({default:m.AdminPanel})));
export default function App(){
 const [products,setProducts]=useState(initialProducts);
 const [settings,setSettings]=useState(initialSettings);
 const [loading,setLoading]=useState(cloudEnabled);
 const [error,setError]=useState('');
 const [selected,setSelected]=useState<IPhoneProduct|null>(null);
 const [compareIds,setCompareIds]=useState<string[]>([]);
 const [hash,setHash]=useState(()=>location.hash);
 useEffect(()=>{const change=()=>{setHash(location.hash);setSelected(null);};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
 useEffect(()=>{if(hash==='#admin'||hash==='#canje')window.scrollTo({top:0,behavior:'instant'});else if(hash){const timer=setTimeout(()=>document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'smooth'}),50);return()=>clearTimeout(timer);}},[hash]);
 useEffect(()=>subscribeCatalog(p=>{setProducts(p);setLoading(false);setError('');},setSettings,()=>{setLoading(false);setError('No se pudo conectar con el catálogo. Intentá recargar la página.');}),[]);
 applyStoreSettings(settings);
 const close=useCallback(()=>setSelected(null),[]);
 const toggle=useCallback((p:IPhoneProduct)=>setCompareIds(prev=>prev.includes(p.id)?prev.filter(id=>id!==p.id):prev.length<3?[...prev,p.id]:prev),[]);
 const compared=useMemo(()=>compareIds.map(id=>products.find(p=>p.id===id)).filter((p):p is IPhoneProduct=>Boolean(p)),[compareIds,products]);
 useEffect(()=>{setCompareIds(prev=>prev.filter(id=>products.some(p=>p.id===id)));},[products]);
 return <MotionConfig reducedMotion="user">{hash==='#admin'?<Suspense fallback={<div className="grid min-h-screen place-items-center">Cargando administración...</div>}><AdminPanel products={products} settings={settings} onProducts={setProducts} onSettings={setSettings}/></Suspense>:hash==='#canje'?<TradeIn products={products}/>:<div className="min-h-screen bg-[#030304] text-zinc-100">
 <Navbar/><main><HeroSection/>{error&&<p role="alert" className="bg-red-100 text-red-900 p-4 text-center text-sm">{error}</p>}
 <CatalogSection products={products} isLoading={loading} compareIds={compareIds} onSelectProduct={setSelected} onToggleCompare={toggle}/>
 <FeaturedCarousel products={products.filter(p=>p.featured&&p.availability!=='Sin stock')} onSelectProduct={setSelected}/>
 <WhyChooseUs/></main><div className="pb-16 md:pb-0"><Footer hasCompareBar={compared.length>0}/></div>
 <a href="#canje" aria-label="Abrir plan canje" className={`fixed left-[max(0.75rem,env(safe-area-inset-left))] z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#18181b]/95 px-4 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl transition hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-white ${compared.length?'bottom-[calc(5.75rem+env(safe-area-inset-bottom))] md:bottom-[max(1.5rem,env(safe-area-inset-bottom))]':'bottom-[max(0.75rem,env(safe-area-inset-bottom))] md:bottom-6'}`}><ArrowLeftRight size={19} aria-hidden="true"/> Plan canje</a>
 <CompareFloatingModal products={compared} onRemoveProduct={id=>setCompareIds(prev=>prev.filter(x=>x!==id))} onClearAll={()=>setCompareIds([])} onInspectProduct={setSelected}/>
 <ProductDetailModal product={selected} onClose={close}/>
 </div>}</MotionConfig>;
}
