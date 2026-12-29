import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, doc, onSnapshot, setDoc, deleteDoc, getDoc } from 'firebase/firestore';
import { DEFAULT_STORE, StoreSettings } from '../config/storeConfig';
import { IPhoneProduct, normalizeAvailability } from '../types/iphone';
import { DEMO_IPHONES } from './iphones';
const env=import.meta.env;
const config={apiKey:env.VITE_FIREBASE_API_KEY,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,projectId:env.VITE_FIREBASE_PROJECT_ID,appId:env.VITE_FIREBASE_APP_ID};
export const cloudEnabled=Object.values(config).every(Boolean);
const app=cloudEnabled?initializeApp(config):null;
export const auth=app?getAuth(app):null;
const db=app?getFirestore(app):null;
const PKEY='arista.demo.products.v2', SKEY='arista.demo.settings.v2';
function read<T>(key:string, fallback:T):T {try {const value=localStorage.getItem(key); return value?JSON.parse(value):fallback;}catch{return fallback;}}
const normalizeProduct=(p:IPhoneProduct):IPhoneProduct=>({...p,availability:normalizeAvailability(p.availability)});
export const initialProducts=()=>db?[]:read<IPhoneProduct[]>(PKEY,DEMO_IPHONES).map(normalizeProduct);
export const initialSettings=()=>db?{...DEFAULT_STORE,isDemoCatalog:false}:read<StoreSettings>(SKEY,DEFAULT_STORE);
export function subscribeCatalog(onProducts:(p:IPhoneProduct[])=>void,onSettings:(s:StoreSettings)=>void,onError:(e:Error)=>void){
 if(!db)return ()=>{};
 const a=onSnapshot(collection(db,'iphones'),s=>onProducts(s.docs.map(d=>normalizeProduct({...d.data(),id:d.id} as IPhoneProduct))),onError);
 const b=onSnapshot(doc(db,'settings','store'),s=>onSettings({...DEFAULT_STORE,isDemoCatalog:false,...s.data()}),onError);
 return ()=>{a();b();};
}
export async function isAdmin(uid:string){return db? (await getDoc(doc(db,'admins',uid))).exists():false;}
export async function saveProduct(p:IPhoneProduct,products:IPhoneProduct[]){
 if(db){await setDoc(doc(db,'iphones',p.id),p);return;}
 const next=products.some(x=>x.id===p.id)?products.map(x=>x.id===p.id?p:x):[p,...products]; localStorage.setItem(PKEY,JSON.stringify(next));return next;
}
export async function removeProduct(id:string,products:IPhoneProduct[]){
 if(db){await deleteDoc(doc(db,'iphones',id));return;}
 const next=products.filter(p=>p.id!==id);localStorage.setItem(PKEY,JSON.stringify(next));return next;
}
export async function saveSettings(s:StoreSettings){if(db){await setDoc(doc(db,'settings','store'),s);return;}localStorage.setItem(SKEY,JSON.stringify(s));return s;}
