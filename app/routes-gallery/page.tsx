'use client';
import Image from 'next/image';
import {useEffect,useState} from 'react';
import {db} from '@/components/SiteAuth';
import {X,ArrowRight,MapPin} from 'lucide-react';
import styles from './routes-gallery.module.css';
type Detail={location?:string;arrival?:string;difficulty?:string;duration?:string;distance?:string;accessibility?:string;equipment?:string;notes?:string;map_url?:string};
type Route={id:string;title:string;description:string;image_url:string;route_details:Detail|null};
const fields:[keyof Detail,string][]=[['location','מיקום'],['arrival','דרכי הגעה'],['difficulty','רמת קושי'],['duration','משך'],['distance','מרחק'],['accessibility','נגישות'],['equipment','ציוד מומלץ'],['notes','מידע נוסף']];
export default function RoutesGallery(){
 const [status,setStatus]=useState<'loading'|'denied'|'ready'|'error'>('loading');
 const [items,setItems]=useState<Route[]>([]);const [selected,setSelected]=useState<Route|null>(null);const [message,setMessage]=useState('');
 useEffect(()=>{if(!db){setStatus('error');return}const client=db;let live=true;
  async function load(){const {data:{session}}=await client.auth.getSession();if(!live)return;if(!session){setItems([]);setStatus('denied');return}
   try{const response=await fetch('/api/route-details',{headers:{Authorization:`Bearer ${session.access_token}`},cache:'no-store'});if(!live)return;
    if(response.status===401){setStatus('denied');return}const payload=await response.json();if(!response.ok)throw Error(payload.error||'Request failed');setItems(payload.routes||[]);setStatus('ready');
   }catch(e){if(live){setMessage(e instanceof Error?e.message:'שגיאת טעינה');setStatus('error')}}}
  void load();const {data}=client.auth.onAuthStateChange(()=>{if(live)void load()});return()=>{live=false;data.subscription.unsubscribe()};
 },[]);
 useEffect(()=>{if(!selected)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setSelected(null)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[selected]);
 return <main className={styles.page} dir="rtl"><div className={styles.wrap}><a href="/#routes" className={styles.back}><ArrowRight size={18}/> חזרה למסלולים</a><header className={styles.heading}><p>יומן המסע של פק״ל</p><h1>כל המסלולים</h1><span>גלו מסלולים מהחפיסה ולמדו עליהם לפני שיוצאים לדרך</span></header>
 {status==='loading'&&<p className={styles.message}>טוענים מסלולים...</p>}
 {status==='denied'&&<div className={styles.message}>יש להתחבר באתר כדי לצפות בגלריה. <a href="/">חזרה לדף הבית</a></div>}
 {status==='error'&&<p role="alert" className={styles.message}>לא ניתן לטעון את המסלולים: {message}</p>}
 {status==='ready'&&<div className={styles.grid}>{items.map(route=><button type="button" key={route.id} className={styles.card} onClick={()=>setSelected(route)}><div className={styles.image}><Image src={route.image_url} alt={route.title} fill sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 24vw" unoptimized={route.image_url.startsWith('https://')}/></div><strong>{route.title}</strong><span>לצפייה בפרטי המסלול</span></button>)}{items.length===0&&<p>עדיין אין מסלולים פעילים להצגה.</p>}</div>}</div>
 {selected&&<div className={styles.backdrop} onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="route-dialog-title"><button className={styles.close} onClick={()=>setSelected(null)} aria-label="סגירה"><X/></button><div className={styles.dialogImage}><Image src={selected.image_url} alt={selected.title} fill sizes="(max-width:640px) 94vw, 680px" unoptimized={selected.image_url.startsWith('https://')}/></div><h2 id="route-dialog-title">{selected.title}</h2><p>{selected.description}</p>{fields.map(([key,label])=>{const value=selected.route_details?.[key];return value?<div className={styles.detail} key={key}><strong>{label}</strong><span>{value}</span></div>:null})}{selected.route_details?.map_url?.startsWith('https://')&&<a className={styles.map} href={selected.route_details.map_url} target="_blank" rel="noopener noreferrer"><MapPin size={18}/> פתיחה במפה</a>}<p className={styles.disclaimer}>יש לבדוק תנאי שטח, מזג אוויר והוראות רשויות לפני היציאה.</p></div></div>}</main>;
}
