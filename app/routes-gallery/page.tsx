'use client';
import Image from 'next/image';
import {useEffect,useState} from 'react';
import {db} from '@/components/SiteAuth';
import {X,ArrowRight} from 'lucide-react';
import styles from './routes-gallery.module.css';
type Route={id:string;title:string;image_url:string;resource:string;number:number;deck:number;region:string;routeType:string;distance:string;difficulty:string;season:string;family:string;description:string;tip:string;verification:string};
const fields:[keyof Route,string][]=[['region','אזור בארץ'],['routeType','סוג מסלול'],['distance','אורך מסלול'],['difficulty','רמת קושי'],['season','עונה מומלצת'],['family','התאמה למשפחות עם ילדים'],['description','תיאור קצר'],['tip','טיפ של פק״ל']];
export default function RoutesGallery(){
 const [status,setStatus]=useState<'loading'|'denied'|'ready'|'error'>('loading');
 const [items,setItems]=useState<Route[]>([]);
 const [selected,setSelected]=useState<Route|null>(null);
 const [message,setMessage]=useState('');
 useEffect(()=>{
  if(!db){setStatus('error');setMessage('Supabase לא הוגדר');return;}
  const client=db;let live=true;
  async function load(){
   const {data:{session}}=await client.auth.getSession();if(!live)return;
   if(!session){setItems([]);setSelected(null);setStatus('denied');return;}
   try{
    const response=await fetch('/api/pakal-card-gallery',{headers:{Authorization:`Bearer ${session.access_token}`},cache:'no-store'});
    if(!live)return;if(response.status===401){setStatus('denied');return;}
    const payload=await response.json();if(!response.ok)throw Error(payload.error||'Request failed');
    setItems(payload.routes||[]);setStatus('ready');
   }catch(e){if(live){setMessage(e instanceof Error?e.message:'שגיאת טעינה');setStatus('error');}}
  }
  void load();const {data}=client.auth.onAuthStateChange(()=>{if(live)void load()});
  return()=>{live=false;data.subscription.unsubscribe()};
 },[]);
 useEffect(()=>{if(!selected)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setSelected(null)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[selected]);
 return <main className={styles.page} dir="rtl"><div className={styles.wrap}>
  <a href="/#routes" className={styles.back}><ArrowRight size={18}/> חזרה למסלולים</a>
  <header className={styles.heading}><p>יומן המסע של פק״ל</p><h1>כל המסלולים</h1><span>בחרו קלף כדי לגלות את פרטי המסלול</span></header>
  {status==='loading'&&<p className={styles.message}>טוענים מסלולים...</p>}
  {status==='denied'&&<div className={styles.message}>יש להתחבר באתר כדי לצפות בגלריה. <a href="/">חזרה לדף הבית</a></div>}
  {status==='error'&&<p role="alert" className={styles.message}>לא ניתן לטעון את המסלולים: {message}</p>}
  {status==='ready'&&<><p className={styles.count}>{items.length} קלפי מסלול</p><div className={styles.grid}>{items.map(route=><button type="button" key={route.id} className={styles.card} onClick={()=>setSelected(route)}><div className={styles.image}><Image src={route.image_url} alt={`קלף ${route.title}`} fill sizes="(max-width:640px) 80vw, (max-width:1024px) 42vw, 22vw"/></div><strong>{route.title}</strong><span>{route.resource} · {route.number}</span></button>)}</div></>}
 </div>
 {selected&&<div className={styles.backdrop} onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="route-dialog-title" dir="rtl"><button type="button" className={styles.close} onClick={()=>setSelected(null)} aria-label="סגירה"><X/></button><div className={styles.dialogImage}><Image src={selected.image_url} alt={selected.title} fill sizes="(max-width:640px) 80vw, 280px"/></div><h2 id="route-dialog-title">{selected.title}</h2>{fields.map(([key,label])=>{const value=selected[key];return value?<div className={styles.detail} key={key}><strong>{label}</strong><span>{String(value)}</span></div>:null})}{selected.verification&&<p className={styles.verification}>הערת אימות: {selected.verification}</p>}<p className={styles.disclaimer}>יש לבדוק תנאי שטח, מזג אוויר, הגבלות גישה והוראות הרשויות לפני היציאה.</p></div></div>}
 </main>;
}
