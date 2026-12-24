'use client';
import Image from 'next/image';
import {useEffect,useMemo,useRef,useState} from 'react';
import {db} from '@/components/SiteAuth';
import RouteFacts from '@/components/RouteFacts';
import {X,ArrowRight,SlidersHorizontal,RotateCcw} from 'lucide-react';
import styles from './routes-gallery.module.css';
type Route={id:string;title:string;image_url:string;resource:string;number:number;deck:number;region:string;routeType:string;distance:string;difficulty:string;season:string;family:string;description:string;tip:string;verification:string};
const fields:[keyof Route,string][]=[['region','אזור בארץ'],['description','תיאור קצר'],['tip','טיפ של פק״ל']];
const norm=(s:unknown)=>String(s??'').trim().replace(/[״׳]/g,'').toLowerCase();
const regionGroup=(s:string)=>{const x=norm(s);if(!x)return '';if(/ים המלח|מדבר יהודה|קומראן|עין גדי|עין בוקק|בקעת הירדן|בנימין|שומרון|ירושלים|שפלת יהודה|לכיש/.test(x))return 'מרכז';if(/נגב|ערבה|אילת|רמון|מכתש|דימונה|ניצנה|באר שבע|צין|דרום/.test(x))return 'דרום';if(/גליל|גולן|חרמון|כנרת|כרמל|חיפה|עמק יזרעאל|עמק החולה|עמק המעיינות|בית שאן|רמות מנשה|צפון/.test(x))return 'צפון';if(/שפלה|שרון|גוש דן|תל אביב|מרכז/.test(x))return 'מרכז';return ''};
const familyGroup=(s:string)=>{const x=norm(s);if(!x||/לא ידוע|לא צוין|תלוי|לבדוק/.test(x))return '';if(/לא מתאים|אינו מתאים|לא מומלץ|לא למשפחות/.test(x))return 'לא מתאים';if(/מתאים|כן|משפחות|ילדים/.test(x))return 'מתאים';return ''};
const km=(s:string)=>{const x=norm(s).replace(',','.');const m=x.match(/(\d+(?:\.\d+)?)/);return m?Number(m[1]):null};
const lengthGroup=(s:string)=>{const n=km(s);return n===null?'':n<=3?'קצר':n<=7?'בינוני':'ארוך'};
const difficultyGroup=(s:string)=>{const x=norm(s);return /קשה|מאתגר/.test(x)?'קשה':/בינוני/.test(x)?'בינוני':/קל/.test(x)?'קל':''};
const options=(items:Route[],key:keyof Route)=>Array.from(new Set(items.map(r=>String(r[key]||'').trim()).filter(Boolean))).sort((a,b)=>a.localeCompare(b,'he'));

// Keep keyboard navigation inside the active dialog and restore focus on close.
function useAccessibleDialog(open:boolean, onEscape:()=>void){
 const dialogRef=useRef<HTMLDivElement>(null);
 const previousFocus=useRef<HTMLElement|null>(null);
 const closeRef=useRef(onEscape);
 useEffect(()=>{closeRef.current=onEscape},[onEscape]);
 useEffect(()=>{
  if(!open)return;
  previousFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const node=dialogRef.current;
  const oldOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  node?.querySelector<HTMLElement>('button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')?.focus();
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closeRef.current();return}
   if(event.key!=='Tab'||!node)return;
   const controls=Array.from(node.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(el=>el.getClientRects().length>0);
   if(!controls.length){event.preventDefault();node.focus();return}
   const first=controls[0],last=controls[controls.length-1];
   if(event.shiftKey&&(document.activeElement===first||!node.contains(document.activeElement))){event.preventDefault();last.focus()}
   else if(!event.shiftKey&&(document.activeElement===last||!node.contains(document.activeElement))){event.preventDefault();first.focus()}
  };
  document.addEventListener('keydown',onKey,true);
  return()=>{document.removeEventListener('keydown',onKey,true);document.body.style.overflow=oldOverflow;previousFocus.current?.focus()};
 },[open]);
 return dialogRef;
}

export default function RoutesGallery(){
 const [status,setStatus]=useState<'loading'|'denied'|'ready'|'error'>('loading');const [items,setItems]=useState<Route[]>([]);const [selected,setSelected]=useState<Route|null>(null);const [message,setMessage]=useState('');
 const dialogRef=useAccessibleDialog(Boolean(selected),()=>setSelected(null));
 const [search,setSearch]=useState(''),[resource,setResource]=useState(''),[region,setRegion]=useState(''),[family,setFamily]=useState(''),[difficulty,setDifficulty]=useState(''),[length,setLength]=useState(''),[season,setSeason]=useState(''),[routeType,setRouteType]=useState(''),[deck,setDeck]=useState(''),[sort,setSort]=useState('number');const [filtersOpen,setFiltersOpen]=useState(false);
 useEffect(()=>{if(!db){setStatus('error');setMessage('Supabase לא הוגדר');return}const client=db;let live=true;async function load(){const {data:{session}}=await client.auth.getSession();if(!live)return;if(!session){setItems([]);setSelected(null);setStatus('denied');return}try{const response=await fetch('/api/pakal-card-gallery',{headers:{Authorization:`Bearer ${session.access_token}`},cache:'no-store'});if(!live)return;if(response.status===401){setStatus('denied');return}const payload=await response.json();if(!response.ok)throw Error(payload.error||'Request failed');setItems(payload.routes||[]);setStatus('ready')}catch(e){if(live){setMessage(e instanceof Error?e.message:'שגיאת טעינה');setStatus('error')}}}void load();const {data}=client.auth.onAuthStateChange(()=>{if(live)void load()});return()=>{live=false;data.subscription.unsubscribe()}},[]);

 const filtered=useMemo(()=>items.filter(r=>{const q=norm(search);return (!q||norm([r.title,r.id,r.number,r.description].join(' ')).includes(q))&&(!resource||r.resource===resource)&&(!region||regionGroup(r.region)===region)&&(!family||familyGroup(r.family)===family)&&(!difficulty||difficultyGroup(r.difficulty)===difficulty)&&(!length||lengthGroup(r.distance)===length)&&(!season||norm(r.season).includes(norm(season)))&&(!routeType||r.routeType===routeType)&&(!deck||String(r.deck)===deck)}).sort((a,b)=>sort==='title'?a.title.localeCompare(b.title,'he'):sort==='distance'?(km(a.distance)??Infinity)-(km(b.distance)??Infinity):Number(a.id.split('-').pop())-Number(b.id.split('-').pop())),[items,search,resource,region,family,difficulty,length,season,routeType,deck,sort]);
 const clear=()=>{setSearch('');setResource('');setRegion('');setFamily('');setDifficulty('');setLength('');setSeason('');setRouteType('');setDeck('');setSort('number')};
 const select=(label:string,value:string,onChange:(v:string)=>void,values:string[])=> <label className="pgField"><span>{label}</span><select value={value} onChange={e=>onChange(e.target.value)}><option value="">הכול</option>{values.map(v=><option key={v} value={v}>{v}</option>)}</select></label>;
 return <main className={styles.page} dir="rtl"><div className={styles.wrap}><a href="/#routes" className={styles.back}><ArrowRight size={18}/> חזרה למסלולים</a><header className={styles.heading}><p>יומן המסע של פק״ל</p><h1>כל המסלולים</h1><span>בחרו קלף כדי לגלות את פרטי המסלול</span></header>
 {status==='loading'&&<p className={styles.message}>טוענים מסלולים...</p>}{status==='denied'&&<div className={styles.message}>יש להתחבר באתר כדי לצפות בגלריה. <a href="/">חזרה לדף הבית</a></div>}{status==='error'&&<p role="alert" className={styles.message}>לא ניתן לטעון את המסלולים: {message}</p>}
 {status==='ready'&&<><section className="pgFilters" aria-label="סינון מסלולים"><div className="pgTop"><label className="pgSearch"><span>חיפוש מסלול או מספר קלף</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="לדוגמה: נחל אוג"/></label><button type="button" className="pgToggle" onClick={()=>setFiltersOpen(v=>!v)} aria-expanded={filtersOpen}><SlidersHorizontal size={18}/> סינון מתקדם</button><button type="button" className="pgClear" onClick={clear}><RotateCcw size={16}/> ניקוי סינון</button></div><div className={`pgChoices ${filtersOpen?'pgExpanded':''}`}>{select('אייקון / משאב',resource,setResource,['אוכל','מים','זמן','מורל'])}{select('אזור בארץ',region,setRegion,['צפון','מרכז','דרום'])}{select('התאמה למשפחות',family,setFamily,['מתאים','לא מתאים'])}{select('רמת קושי',difficulty,setDifficulty,['קל','בינוני','קשה'])}{select('אורך מסלול',length,setLength,['קצר','בינוני','ארוך'])}{select('עונה מומלצת',season,setSeason,['אביב','קיץ','סתיו','חורף'])}{select('סוג מסלול',routeType,setRouteType,options(items,'routeType'))}{select('חפיסה',deck,setDeck,['1','2'])}{select('מיון',sort,setSort,['number','title','distance'].map(x=>x))}</div><p className="pgHint">סינון האזור מבוסס על האזור הרשום במסלול. נתונים חסרים אינם משויכים אוטומטית.</p></section><p className={styles.count}>מציגים {filtered.length} מתוך {items.length} קלפי מסלול</p>{filtered.length===0?<p className={styles.message}>לא נמצאו מסלולים התואמים לסינון. <button type="button" onClick={clear}>ניקוי סינון</button></p>:<div className={styles.grid}>{filtered.map(route=><button type="button" key={route.id} className={styles.card} aria-label={`פרטי המסלול: ${route.title}`} onClick={()=>setSelected(route)}><div className={styles.image}><Image src={route.image_url} alt={`קלף ${route.title}`} fill sizes="(max-width:640px) 80vw, (max-width:1024px) 42vw, 22vw"/></div></button>)}</div>}</>}
 </div>{selected&&<div className={styles.backdrop} onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className={styles.dialog} ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="route-dialog-title" dir="rtl"><button type="button" className={styles.close} onClick={()=>setSelected(null)} aria-label="סגירה"><X/></button><div className={styles.dialogImage}><Image src={selected.image_url} alt={selected.title} fill sizes="(max-width:640px) 80vw, 280px"/></div><h2 id="route-dialog-title">{selected.title}</h2><RouteFacts routeType={selected.routeType} distance={selected.distance} difficulty={selected.difficulty} season={selected.season} family={selected.family}/>{fields.map(([key,label])=>{const value=selected[key];return value?<div className={styles.detail} key={key}><strong>{label}</strong><span>{String(value)}</span></div>:null})}{selected.verification&&<p className={styles.verification}>הערת אימות: {selected.verification}</p>}
 <aside className="pgSafety" aria-label="מידע חשוב לבטיחות המטיילים"><strong>⚠️ חשוב לפני היציאה לטיול</strong><p>המידע על המסלול, לרבות מרחק, קושי והתאמה למשפחות, הוא כללי ועשוי להשתנות. מסלולים עשויים להיסגר ללא הודעה מוקדמת. לפני היציאה יש לבדוק תחזית מזג אוויר, סכנת שיטפונות, מצב השבילים, מגבלות גישה והודעות הרשויות המוסמכות. יש להתאים את הטיול ליכולות המשתתפים ולהצטייד בהתאם. אין להיכנס למסלול סגור או מסוכן. ההחלטה לצאת וההתנהלות בשטח הן באחריות המטייל, בכפוף להוראות הדין.</p><a href="/terms" target="_blank" rel="noopener noreferrer">לתנאי השימוש והמידע המלא ←</a></aside>
 </div></div>}
 <style>{`.pgFilters{background:#fff9ed;border:1px solid #c5a675;border-radius:18px;padding:18px;margin:20px 0;box-shadow:0 4px 14px #30251410}.pgTop{display:flex;flex-wrap:wrap;gap:12px;align-items:end}.pgSearch{flex:1;min-width:200px}.pgSearch span,.pgField span{display:block;font-weight:700;color:#31553c;margin-bottom:6px}.pgSearch input,.pgField select{box-sizing:border-box;width:100%;border:1px solid #b9a37e;border-radius:10px;background:white;color:#263f2c;padding:11px;font:inherit;min-height:44px}.pgToggle,.pgClear{display:flex;align-items:center;justify-content:center;gap:7px;border:1px solid #a68753;border-radius:10px;background:#e9dfc8;color:#294a34;padding:11px 14px;cursor:pointer;font:inherit;font-weight:700;min-height:44px}.pgChoices{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-top:15px}.pgHint{font-size:.82rem;color:#675e4e;margin:10px 0 0}.pgSafety{margin-top:18px;padding:14px 16px;border:1px solid #a87635;border-right:5px solid #a87635;border-radius:12px;background:#fff9e9;color:#40351f;line-height:1.7}.pgSafety strong{display:block;font-size:1rem}.pgSafety p{margin:8px 0;font-size:.9rem}.pgSafety a{color:#23553b;font-weight:800;text-decoration:underline}@media(max-width:720px){.pgChoices{display:none;grid-template-columns:repeat(2,minmax(0,1fr))}.pgChoices.pgExpanded{display:grid}.pgTop>*{flex:1 1 100%}.pgToggle,.pgClear{flex:1 1 40%}}`}</style></main>;
}
