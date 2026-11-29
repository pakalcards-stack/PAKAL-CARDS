'use client';
import Image from 'next/image';
import {useEffect,useState} from 'react';
import {db} from '@/components/SiteAuth';
import {X,MapPin,ArrowRight} from 'lucide-react';
import styles from './routes-gallery.module.css';
type Detail={location:string|null;arrival:string|null;difficulty:string|null;duration:string|null;distance:string|null;accessibility:string|null;equipment:string|null;notes:string|null;map_url:string|null};
type Route={id:string;title:string;description:string;image_url:string;route_details:Detail|null};
const fields:[keyof Detail,string][]=[['location','מיקום'],['arrival','דרכי הגעה'],['difficulty','רמת קושי'],['duration','משך המסלול'],['distance','אורך המסלול'],['accessibility','נגישות'],['equipment','ציוד מומלץ'],['notes','מידע נוסף']];
export default function RoutesGallery(){
 const [state,setState]=useState<'loading'|'denied'|'ready'|'error'>('loading');
 const [routes,setRoutes]=useState<Route[]>([]);const [selected,setSelected]=useState<Route|null>(null);
 useEffect(()=>{
  if(!db){setState('error');return;}
  let live=true;
  const load=async()=>{
   const {data:{session}}=await db!.auth.getSession();
   if(!live)return;
   if(!session){setState('denied');setRoutes([]);return;}
   try{const response=await fetch('/api/route-details',{headers:{Authorization:`Bearer ${session.access_token}`},cache:'no-store'});
    if(!live)return;
    if(response.status===401){setState('denied');return;}
    if(!response.ok)throw new Error('Request failed');
    const json=await response.json();setRoutes(json.routes||[]);setState('ready');
   }catch{if(live)setState('error');}
  };
  void load();const {data}=db.auth.onAuthStateChange(()=>{if(live)void load();});
  return()=>{live=false;data.subscription.unsubscribe();};
 },[]);
 useEffect(()=>{if(!selected)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setSelected(null)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[selected]);
 return <main className={styles.page} dir="rtl"><div className={styles.wrap}>
  <a href="/#routes" className={styles.back}><ArrowRight size={18}/> חזרה למסלולים</a>
  <header className={styles.heading}><p>יומן המסע של פק״ל</p><h1>כל המסלולים</h1><span>גלו מסלולים מהחפיסה ולמדו עליהם לפני שיוצאים לדרך</span></header>
  {state==='loading'&&<p role="status" className={styles.message}>טוענים מסלולים...</p>}
  {state==='denied'&&<div className={styles.message}><h2>המסלולים המלאים זמינים לחברים מחוברים</h2><p>התחברו באמצעות כפתור ההתחברות בדף הבית כדי לצפות בגלריה.</p><a href="/">חזרה לדף הבית</a></div>}
  {state==='error'&&<p role="alert" className={styles.message}>לא ניתן לטעון את המסלולים כרגע.</p>}
  {state==='ready'&&<div className={styles.grid}>{routes.map(route=><button type="button" key={route.id} className={styles.card} onClick={()=>setSelected(route)}><div className={styles.image}><Image src={route.image_url} alt={route.title} fill sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 24vw" unoptimized={route.image_url.startsWith('https://')}/></div><strong>{route.title}</strong><span>לצפייה בפרטי המסלול</span></button>)}{routes.length===0&&<p>עדיין אין מסלולים להצגה.</p>}</div>}
 </div>{selected&&<div className={styles.backdrop} onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="route-dialog-title"><button className={styles.close} onClick={()=>setSelected(null)} aria-label="סגירה"><X/></button><div className={styles.dialogImage}><Image src={selected.image_url} alt={selected.title} fill sizes="(max-width:640px) 94vw, 680px" unoptimized={selected.image_url.startsWith('https://')}/></div><h2 id="route-dialog-title">{selected.title}</h2>{selected.description&&<p>{selected.description}</p>}{fields.map(([key,label])=>{const value=selected.route_details?.[key];return value?<div key={key} className={styles.detail}><strong>{label}</strong><span>{value}</span></div>:null})}{selected.route_details?.map_url&&/^https:\/\//.test(selected.route_details.map_url)&&<a className={styles.map} href={selected.route_details.map_url} target="_blank" rel="noopener noreferrer"><MapPin size={18}/> פתיחה במפה</a>}<p className={styles.disclaimer}>לפני היציאה יש לבדוק תנאי שטח, מזג אוויר והנחיות עדכניות של הרשויות.</p></div></div>}</main>;
}
