import { useCallback, useEffect, useMemo, useState, lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowLeftRight, House, LayoutGrid, MessageCircle } from 'lucide-react';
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
import { applyStoreSettings, buildWhatsAppGeneralUrl } from './config/storeConfig';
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
 useEffect(()=>{if(hash==='#admin')window.scrollTo({top:0,behavior:'instant'});else if(hash){const timer=setTimeout(()=>document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'smooth'}),50);return()=>clearTimeout(timer);}},[hash]);
 useEffect(()=>subscribeCatalog(p=>{setProducts(p);setLoading(false);setError('');},setSettings,()=>{setLoading(false);setError('No se pudo conectar con el catálogo. Intentá recargar la página.');}),[]);
 applyStoreSettings(settings);
 const close=useCallback(()=>setSelected(null),[]);
 const toggle=useCallback((p:IPhoneProduct)=>setCompareIds(prev=>prev.includes(p.id)?prev.filter(id=>id!==p.id):prev.length<3?[...prev,p.id]:prev),[]);
 const compared=useMemo(()=>compareIds.map(id=>products.find(p=>p.id===id)).filter((p):p is IPhoneProduct=>Boolean(p)),[compareIds,products]);
 useEffect(()=>{setCompareIds(prev=>prev.filter(id=>products.some(p=>p.id===id)));},[products]);
 return <MotionConfig reducedMotion="user">{hash==='#admin'?<Suspense fallback={<div className="grid min-h-screen place-items-center">Cargando administración...</div>}><AdminPanel products={products} settings={settings} onProducts={setProducts} onSettings={setSettings}/></Suspense>:<div className="min-h-screen bg-[#030304] text-zinc-100 mobile-bottom-space">
 <Navbar/><main><HeroSection/>{error&&<p role="alert" className="bg-red-100 text-red-900 p-4 text-center text-sm">{error}</p>}
 <CatalogSection products={products} isLoading={loading} compareIds={compareIds} onSelectProduct={setSelected} onToggleCompare={toggle}/>
 <FeaturedCarousel products={products.filter(p=>p.featured&&p.availability!=='Vendido')} onSelectProduct={setSelected}/>
 <TradeIn products={products}/><WhyChooseUs/></main><Footer hasCompareBar={compared.length>0}/>
 <div className="fixed bottom-0 inset-x-0 z-30 md:hidden flex justify-center px-3 pb-[max(.65rem,env(safe-area-inset-bottom))] pointer-events-none"><nav aria-label="Acceso rápido" className="pointer-events-auto w-full max-w-sm grid grid-cols-4 bg-[#161619]/95 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-1.5">{[{href:'#inicio',name:'Inicio',Icon:House},{href:'#catalogo',name:'Catálogo',Icon:LayoutGrid},{href:'#canje',name:'Canje',Icon:ArrowLeftRight},{href:buildWhatsAppGeneralUrl(),name:'Consultar',Icon:MessageCircle}].map(({href,name,Icon})=><a key={name} href={href} target={name==='Consultar'?'_blank':undefined} rel="noopener noreferrer" className={`flex flex-col items-center gap-1 py-2 rounded-xl text-[10px] ${hash===href||(!hash&&name==='Inicio')?'bg-white/10 text-white':'text-zinc-400'}`}><Icon size={19}/>{name}</a>)}</nav></div>
 <CompareFloatingModal products={compared} onRemoveProduct={id=>setCompareIds(prev=>prev.filter(x=>x!==id))} onClearAll={()=>setCompareIds([])} onInspectProduct={setSelected}/>
 <ProductDetailModal product={selected} onClose={close}/>
 </div>}</MotionConfig>;
}
