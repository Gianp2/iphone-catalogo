import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, doc, onSnapshot, setDoc, deleteDoc, getDoc, getDocs, query, limit, runTransaction } from 'firebase/firestore';
import { DEFAULT_STORE, StoreSettings } from '../config/storeConfig';
import { IPhoneProduct, normalizeAvailability } from '../types/iphone';
import { DEMO_IPHONES } from './iphones';
const env=import.meta.env;
const config={apiKey:env.VITE_FIREBASE_API_KEY,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN,projectId:env.VITE_FIREBASE_PROJECT_ID,appId:env.VITE_FIREBASE_APP_ID};
export const cloudEnabled=Object.values(config).every(Boolean);
const app=cloudEnabled?initializeApp(config):null;
export const auth=app?getAuth(app):null;
const db=app?getFirestore(app):null;
const normalizeProduct=(p:IPhoneProduct):IPhoneProduct=>({...p,availability:normalizeAvailability(p.availability)});
export const initialProducts=()=>db?[]:DEMO_IPHONES.map(normalizeProduct);
export const initialSettings=()=>db?{...DEFAULT_STORE,isDemoCatalog:false}:{...DEFAULT_STORE};
export function subscribeCatalog(onProducts:(p:IPhoneProduct[])=>void,onSettings:(s:StoreSettings)=>void,onError:(e:Error)=>void){
 if(!db)return ()=>{};
 const a=onSnapshot(collection(db,'iphones'),s=>onProducts(s.docs.map(d=>normalizeProduct({...d.data(),id:d.id} as IPhoneProduct))),onError);
 const b=onSnapshot(doc(db,'settings','store'),s=>onSettings({...DEFAULT_STORE,isDemoCatalog:false,...s.data()}),onError);
 return ()=>{a();b();};
}
export function watchAdmin(uid:string,onChange:(allowed:boolean)=>void,onError:()=>void){return db?onSnapshot(doc(db,'admins',uid),s=>onChange(s.exists()),onError):()=>{};}
export async function isAdmin(uid:string){return db? (await getDoc(doc(db,'admins',uid))).exists():false;}
async function requireAdmin(){
 if(!db||!auth?.currentUser||!await isAdmin(auth.currentUser.uid))throw new Error('No tenés permiso para modificar el catálogo.');
 return db;
}
export async function saveProduct(p:IPhoneProduct,_products:IPhoneProduct[]):Promise<IPhoneProduct[]|undefined>{
 const authorizedDb=await requireAdmin();await setDoc(doc(authorizedDb,'iphones',p.id),p);return undefined;
}
export async function removeProduct(id:string,_products:IPhoneProduct[]):Promise<IPhoneProduct[]|undefined>{
 const authorizedDb=await requireAdmin();await deleteDoc(doc(authorizedDb,'iphones',id));return undefined;
}
export async function saveSettings(s:StoreSettings):Promise<StoreSettings|undefined>{
 const authorizedDb=await requireAdmin();await setDoc(doc(authorizedDb,'settings','store'),s);return undefined;
}

export async function seedDemoCatalog(){
 const authorizedDb=await requireAdmin();
 if(!(await getDocs(query(collection(authorizedDb,'iphones'),limit(1)))).empty)throw new Error('Ya hay equipos cargados.');
 await runTransaction(authorizedDb,async tx=>{
  const refs=DEMO_IPHONES.map(p=>doc(authorizedDb,'iphones',p.id));
  const settingsRef=doc(authorizedDb,'settings','store');
  const snapshots=await Promise.all([...refs.map(ref=>tx.get(ref)),tx.get(settingsRef)]);
  if(snapshots.slice(0,-1).some(s=>s.exists()))throw new Error('Ya hay equipos de ejemplo cargados.');
  if(snapshots[snapshots.length-1].exists()&&!snapshots[snapshots.length-1].data()?.isDemoCatalog)throw new Error('El catálogo ya está configurado como real.');
  DEMO_IPHONES.forEach((p,i)=>tx.set(refs[i],p));
  if(!snapshots[snapshots.length-1].exists())tx.set(settingsRef,DEFAULT_STORE);
 });
}
