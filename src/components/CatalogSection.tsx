import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { IPhoneProduct, CatalogFilterState, AVAILABILITY_OPTIONS } from '../types/iphone';
import { ProductCard } from './ProductCard';
import { useScrollLock } from '../hooks/useScrollLock';
import { STORE_CONFIG } from '../config/storeConfig';
const defaults: CatalogFilterState = {search:'',generation:'Todas', storage:'Todas',condition:'Todos',availability:'Todas',priceRange:'all',sortBy:'featured',batteryMin:'0',color:'Todas'};
const norm=(v:string)=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
interface Props {products:IPhoneProduct[];isLoading:boolean;compareIds:string[];onSelectProduct:(p:IPhoneProduct)=>void;onToggleCompare:(p:IPhoneProduct)=>void;}
export function CatalogSection({products,isLoading,compareIds,onSelectProduct,onToggleCompare}:Props){
 const [filters,setFilters]=useState(defaults);
 const [sheet,setSheet]=useState(false);
 useScrollLock(sheet);
 const [suggest,setSuggest]=useState(false);
 const set=<K extends keyof CatalogFilterState>(k:K,v:CatalogFilterState[K])=>setFilters(f=>({...f,[k]:v}));
 const generations=[...new Set(products.map(p=>p.generation))].sort((a,b)=>b.localeCompare(a,'es',{numeric:true}));
 const storages=[...new Set(products.map(p=>p.storage))].sort((a,b)=>a.localeCompare(b,'es',{numeric:true}));
 const colors=[...new Set(products.map(p=>p.color))].sort();
 const matchesSearch=(p:IPhoneProduct)=>norm(filters.search).trim().split(/\s+/).every(t=>norm(`${p.model} ${p.color} ${p.storage} ${p.condition}`).includes(t));
 const suggestions=products.filter(matchesSearch).slice(0,5);
 const filtered=useMemo(()=>products.filter(p=>matchesSearch(p)&&
 (filters.generation==='Todas'||p.generation===filters.generation)&&(filters.storage==='Todas'||p.storage===filters.storage)&&
 (filters.color==='Todas'||p.color===filters.color)&&(filters.condition==='Todos'||p.condition===filters.condition)&&
 (filters.availability==='Todas'||p.availability===filters.availability)&&p.batteryHealth>=Number(filters.batteryMin)&&
 (filters.priceRange==='all'||(filters.priceRange==='under-650'&&p.priceUSD<650)||(filters.priceRange==='650-950'&&p.priceUSD>=650&&p.priceUSD<=950)||(filters.priceRange==='over-950'&&p.priceUSD>950)))
 .sort((a,b)=>filters.sortBy==='price-asc'?a.priceUSD-b.priceUSD:filters.sortBy==='price-desc'?b.priceUSD-a.priceUSD:
 ['Disponible','Por pedido','Sin stock'].indexOf(a.availability)-['Disponible','Por pedido','Sin stock'].indexOf(b.availability)||Number(b.featured)-Number(a.featured)||b.priceUSD-a.priceUSD),[products,filters]);
 const active=(Object.keys(defaults) as (keyof CatalogFilterState)[]).filter(k=>k!=='sortBy'&&filters[k]!==defaults[k]);
 const select=(label:string,k:keyof CatalogFilterState,options:[string,string][])=> <label className="min-w-0 flex flex-col gap-1.5"><span className="text-xs font-medium text-zinc-600">{label}</span><select className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900" value={filters[k]} onChange={e=>set(k,e.target.value as never)}>{options.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>;
 const opts=(all:string,values:string[]):[string,string][]=>[[all,'Todos'],...values.map(v=>[v,v] as [string,string])];
 const fields=()=> <>
 {select('Estado','condition',[['Todos','Todos'],['Nuevo','Nuevo'],['Usado','Seminuevo']])}
 {select('Capacidad','storage',opts('Todas',storages))}
 {select('Color','color',opts('Todas',colors))}
 {select('Precio','priceRange',[['all','Cualquier precio'],['under-650','Menos de USD 650'],['650-950','USD 650 – 950'],['over-950','Más de USD 950']])}
 {select('Batería','batteryMin',[['0','Todas'],['85','85% o más'],['90','90% o más'],['95','95% o más'],['100','100%']])}
 {select('Disponibilidad','availability',opts('Todas',[...AVAILABILITY_OPTIONS]))}
 </>;
 return <section id="catalogo" className="scroll-mt-16 bg-[#f6f6f4] text-zinc-950 py-12 sm:py-20"><div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
 <header className="flex flex-wrap justify-between items-end gap-3"><div>{STORE_CONFIG.isDemoCatalog&&<p className="text-xs text-zinc-500 mb-2">Catálogo demostrativo · Precios de referencia</p>}<h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Encontrá tu iPhone</h2></div><span aria-live="polite" className="text-sm text-zinc-500">{filtered.length} equipos</span></header>
 <div className="mt-6 flex gap-2 items-center">
 <div className="relative flex-1 min-w-0"><div className="flex items-center rounded-xl border border-zinc-200 bg-white px-3 gap-2"><Search size={19} className="text-zinc-400 shrink-0"/><input value={filters.search} onFocus={()=>setSuggest(true)} onBlur={()=>setTimeout(()=>setSuggest(false),150)} onChange={e=>{set('search',e.target.value);setSuggest(true)}} onKeyDown={e=>{if(e.key==='Escape'||e.key==='Enter')setSuggest(false)}} placeholder="Modelo, color, capacidad..." aria-label="Buscar equipos" className="w-full min-w-0 h-12 outline-none bg-transparent text-base sm:text-sm"/>{filters.search&&<button aria-label="Limpiar búsqueda" onClick={()=>set('search','')}><X size={17}/></button>}</div>
 {suggest&&filters.search&&suggestions.length>0&&<div className="absolute z-20 top-full mt-1 rounded-xl border border-zinc-200 bg-white shadow-xl w-full overflow-hidden">{suggestions.map(p=><button key={p.id} onMouseDown={e=>e.preventDefault()} onClick={()=>{setSuggest(false);onSelectProduct(p)}} className="block w-full text-left py-3 px-4 text-sm hover:bg-zinc-100">{p.model} · {p.storage} · {p.color}</button>)}</div>}</div>
 <button onClick={()=>setSheet(true)} className="lg:hidden rounded-xl bg-zinc-950 text-white h-12 px-3 flex items-center gap-2 text-sm"><SlidersHorizontal size={18}/> Filtros{active.length>0&&<span className="bg-white text-black rounded-full text-xs px-1.5">{active.length}</span>}</button>
 </div>
 <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-2">{['Todas',...generations].map(g=><button key={g} aria-pressed={filters.generation===g} onClick={()=>set('generation',g)} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium border ${filters.generation===g?'bg-zinc-950 text-white border-zinc-950':'bg-white border-zinc-200'}`}>{g==='Todas'?'Todos':g}</button>)}</div>
 <div className="hidden lg:grid grid-cols-6 gap-3 mt-4">{fields()}</div>
 <div className="flex justify-between items-center gap-2 mt-4 mb-4"><button onClick={()=>setFilters(defaults)} disabled={!active.length} className="text-xs flex items-center gap-1.5 text-zinc-600 disabled:opacity-40"><RotateCcw size={14}/> Limpiar filtros{active.length>0?` (${active.length})`:''}</button><select aria-label="Ordenar equipos" value={filters.sortBy} onChange={e=>set('sortBy',e.target.value as CatalogFilterState['sortBy'])} className="rounded-lg border border-zinc-200 bg-white py-2 px-2 text-xs"><option value="featured">Destacados</option><option value="price-asc">Menor precio</option><option value="price-desc">Mayor precio</option></select></div>
 {active.length>0&&<div className="flex flex-wrap gap-1.5 mb-4">{active.filter(k=>k!=='search').map(k=><button key={k} onClick={()=>set(k,defaults[k])} className="flex items-center gap-1 rounded-full bg-zinc-200/70 px-2.5 py-1.5 text-xs">{k==='batteryMin'?`Batería +${filters[k]}%`:k==='priceRange'?({ 'under-650':'Menos de USD 650','650-950':'USD 650–950','over-950':'Más de USD 950'} as Record<string,string>)[filters[k]]:filters[k]}<X size={12}/></button>)}</div>}
 {isLoading?<div className="grid grid-cols-2 lg:grid-cols-3 gap-3">{[1,2,3,4].map(i=><div key={i} className="h-64 rounded-2xl bg-zinc-200 animate-pulse"/>)}</div>:filtered.length===0?<div className="rounded-2xl bg-white border border-zinc-200 py-16 text-center"><Search className="mx-auto text-zinc-400"/><p className="font-medium mt-3">No encontramos equipos</p><button className="mt-3 underline text-sm" onClick={()=>setFilters(defaults)}>Restablecer filtros</button></div>:<div className="grid grid-cols-1 min-[340px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-5">{filtered.map((p,i)=><ProductCard key={p.id} product={p} index={i} isCompared={compareIds.includes(p.id)} compareLimitReached={compareIds.length>=3} onSelect={onSelectProduct} onToggleCompare={onToggleCompare}/>)}</div>}
 </div>{sheet&&<div className="fixed inset-0 z-[65] lg:hidden flex items-end" onKeyDown={e=>{if(e.key==='Escape')setSheet(false)}}><button aria-label="Cerrar filtros" className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={()=>setSheet(false)}/><div role="dialog" aria-modal="true" aria-label="Filtros" className="relative bg-white rounded-t-3xl p-5 w-full max-h-[85dvh] overflow-auto pb-[max(1.25rem,env(safe-area-inset-bottom))]"><div className="flex items-center justify-between mb-5"><h3 className="text-xl font-semibold">Filtrar equipos</h3><button autoFocus aria-label="Cerrar" onClick={()=>setSheet(false)} className="p-2 rounded-full bg-zinc-100"><X/></button></div><div className="grid grid-cols-2 gap-3">{fields()}</div><button onClick={()=>setSheet(false)} className="mt-5 w-full h-12 bg-zinc-950 rounded-xl text-white font-semibold">Ver {filtered.length} equipos</button></div></div>}</section>;
}
