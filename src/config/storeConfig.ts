import { IPhoneProduct } from '../types/iphone';

export interface StoreSettings {brandWordmark:string;brandFullName:string;tagline:string;whatsappNumber:string;whatsappDisplay:string;instagramHandle:string;instagramUrl:string;email:string;currency:string;isDemoCatalog:boolean}
export const DEFAULT_STORE: StoreSettings = {brandWordmark:'Arista',brandFullName:'Arista Mobile',tagline:'Especialistas en iPhones nuevos y seminuevos seleccionados.',whatsappNumber:'',whatsappDisplay:'Sin configurar',instagramHandle:'@aristamobile.demo',instagramUrl:'https://instagram.com',email:'contacto@aristamobile.demo',currency:'USD',isDemoCatalog:true};
export let STORE_CONFIG = {...DEFAULT_STORE};
export function applyStoreSettings(settings:StoreSettings){STORE_CONFIG={...settings};}
export function buildWhatsAppGeneralUrl(message='Hola, ¿cómo estás? Quería consultar por los iPhones disponibles.'){
 const number=STORE_CONFIG.whatsappNumber.replace(/\D/g,'');
 return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
export function buildWhatsAppProductUrl(p:IPhoneProduct){
 return buildWhatsAppGeneralUrl(`Hola, ¿cómo estás? Quería consultar por este equipo:\n• ${p.model} – ${p.storage}\n• Color: ${p.color}\n• Estado: ${p.condition} | Batería: ${p.batteryHealth}%\n• Precio publicado: ${formatPriceUSD(p.priceUSD)}\n• Disponibilidad: ${p.availability}\n¿Me confirmás el precio y disponibilidad?\nReferencia: ${p.id}`);
}
export function formatPriceUSD(price:number){return `USD ${price.toLocaleString('es-AR',{maximumFractionDigits:2})}`;}
