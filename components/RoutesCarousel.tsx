'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,ImagePlus,Pencil,Trash2,X,Check} from 'lucide-react';
import {db} from './SiteAuth';
import cardDetails from '@/data/pakal-card-routes.json';
import RouteFacts from './RouteFacts';

type Route={id:string;card_id:string|null;title:string;description:string;image_url:string;sort_order:number;active:boolean};
type Card=(typeof cardDetails)[number];
const catalog:Card[]=cardDetails.filter(c=>Boolean(c.image_url));
const byId=new Map(catalog.map(c=>[c.id,c]));
const resourceTheme:Record<string,string>={'אוכל':'food','מים':'water','זמן':'time','מורל':'morale'};
const resolveCard=(r:Route)=>r.card_id?byId.get(r.card_id):undefined;
const examples:Route[]=catalog.slice(0,4).map((c,i)=>({id:c.id,card_id:c.id,title:c.title,description:c.description,image_url:c.image_url,sort_order:i,active:true}));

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

export default function RoutesCarousel(){
 const [items,setItems]=useState<Route[]>(examples),[admin,setAdmin]=useState(false),[editing,setEditing]=useState<string|null>(null),[selected,setSelected]=useState<Card|null>(null),[chosenId,setChosenId]=useState(catalog[0]?.id||''),[busy,setBusy]=useState(false),[notice,setNotice]=useState('');
 const popupRef=useAccessibleDialog(Boolean(selected),()=>setSelected(null));
 const rail=useRef<HTMLDivElement>(null),index=useRef(0),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>{if(!db)return;void reload();void refreshAdmin();const {data}=db.auth.onAuthStateChange(()=>{void refreshAdmin()});return()=>data.subscription.unsubscribe()},[]);
 async function reload(){if(!db)return;const {data,error}=await db.from('routes').select('id,card_id,title,description,image_url,sort_order,active').eq('active',true).order('sort_order');if(error){setNotice('טעינת המסלולים נכשלה: '+error.message);return}const existing=(data||[]) as Route[];const valid=existing.flatMap(r=>{const c=resolveCard(r);return c?[{...r,card_id:c.id,title:c.title,description:c.description,image_url:c.image_url}]:[]});if(valid.length!==existing.length)setNotice('חלק מהמסלולים אינם מקושרים לקלף מוכר.');setItems(existing.length?valid:examples)}
 async function refreshAdmin(){if(!db)return;const {data:{user}}=await db.auth.getUser();if(!user){setAdmin(false);return}const {data,error}=await db.rpc('is_admin');setAdmin(!error&&data===true)}
 function edit(r?:Route){if(!admin)return;setEditing(r?.id||'new');setChosenId(r?.card_id||(r?resolveCard(r)?.id:undefined)||catalog[0]?.id||'');setNotice('')}
 async function save(){if(!db||!admin||!editing||busy)return;const c=byId.get(chosenId);if(!c){setNotice('יש לבחור קלף תקין.');return}if(items.some(r=>r.card_id===c.id&&r.id!==editing)){setNotice('הקלף כבר מופיע בקרוסלה.');return}setBusy(true);setNotice('');try{const payload={card_id:c.id,title:c.title,description:c.description,image_url:c.image_url};const response=editing==='new'?await db.from('routes').insert({...payload,sort_order:items.length,active:true}):await db.from('routes').update(payload).eq('id',editing);if(response.error)throw response.error;setEditing(null);await reload()}catch(e){setNotice('השמירה נכשלה: '+(e instanceof Error?e.message:'שגיאה'))}finally{setBusy(false)}}
 async function remove(r:Route){if(!db||!admin||busy||!confirm(`למחוק את ״${r.title}״?`))return;setBusy(true);try{const {error}=await db.from('routes').delete().eq('id',r.id);if(error)throw error;await reload()}catch(e){setNotice('המחיקה נכשלה: '+(e instanceof Error?e.message:'שגיאה'))}finally{setBusy(false)}}
 function alignCard(i:number,behavior:ScrollBehavior='auto'){const el=rail.current;if(!el)return;const card=el.querySelectorAll<HTMLElement>('.routeCard')[i];if(!card)return;const a=el.getBoundingClientRect(),b=card.getBoundingClientRect();el.scrollBy({left:b.left+b.width/2-a.left-a.width/2,behavior})}
 useEffect(()=>{index.current=items.length>1?items.length:0;const a=requestAnimationFrame(()=>alignCard(index.current));return()=>{cancelAnimationFrame(a);if(timer.current)clearTimeout(timer.current)}},[items]);
 function moveCarousel(d:-1|1){const n=items.length;if(n<2)return;if(timer.current)clearTimeout(timer.current);index.current+=d;alignCard(index.current,'smooth');timer.current=setTimeout(()=>{index.current=n+((index.current%n)+n)%n;alignCard(index.current,'auto')},550)}
 const displayed=items.length>1?[...items,...items,...items]:items;
 return <section id="routes" className="routes">
  <div className="routesHeading"><h2>מסלולים</h2><p>גלו מקומות ומסלולים ברחבי הארץ</p>{admin&&<button className="routeAdd" onClick={()=>edit()}><ImagePlus size={19}/>הוספת מסלול</button>}</div>
  <a href="/routes-gallery" className="routeAllLink" style={{display:'table',margin:'12px auto 24px',padding:'12px 28px',border:'1px solid #a67c46',borderRadius:999,color:'#315742',background:'#fff8e9',fontWeight:700,textDecoration:'none'}}>לכל המסלולים ←</a>
  <div className="carousel pakalCarouselNav"><button type="button" className="carouselArrow pakalBigArrow" aria-label="הקודם" onClick={()=>moveCarousel(-1)}><ChevronRight size={36} strokeWidth={2.6}/></button>
   <div className="rail rail3d" ref={rail} style={{scrollSnapType:'none'}}>{displayed.map((r,i)=><article className="routeCard" key={`${r.id}-${i}`}><button type="button" className="pakalCardClick" aria-label={`פרטי המסלול: ${r.title}`} onClick={()=>{const c=resolveCard(r);if(c)setSelected(c)}}><div className="photo"><Image src={r.image_url} alt={r.title} fill sizes="(max-width:760px) 82vw, 340px" style={{objectFit:'contain'}} unoptimized={r.image_url.startsWith('https://')}/></div></button>{admin&&<div className="routeActions"><button onClick={()=>edit(r)}><Pencil size={16}/>עריכה</button><button onClick={()=>void remove(r)} disabled={busy}><Trash2 size={16}/>מחיקה</button></div>}</article>)}{!items.length&&<p>אין מסלולים להצגה.</p>}</div>
   <button type="button" className="carouselArrow pakalBigArrow" aria-label="הבא" onClick={()=>moveCarousel(1)}><ChevronLeft size={36} strokeWidth={2.6}/></button></div>
  {editing&&admin&&<div className="routeEditorBackdrop"><div className="routeEditor" role="dialog" aria-modal="true" aria-labelledby="route-editor"><div className="routeEditorHead"><h3 id="route-editor">{editing==='new'?'הוספת מסלול':'עריכת מסלול'}</h3><button onClick={()=>setEditing(null)} aria-label="סגירה"><X/></button></div><label>בחרו קלף מהגלריה<select value={chosenId} onChange={e=>setChosenId(e.target.value)}>{catalog.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></label>{byId.get(chosenId)&&<div className="routePreview"><img src={byId.get(chosenId)!.image_url} alt="תצוגה מקדימה"/></div>}<div className="routeEditorButtons"><button onClick={()=>setEditing(null)}>ביטול</button><button disabled={busy} onClick={()=>void save()}><Check size={17}/>{busy?'שומר...':'שמירה'}</button></div></div></div>}
  {selected&&<div className="pakalPopupBackdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className={`pakalPopup pakalPopup--${resourceTheme[selected.resource]||'default'}`} ref={popupRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="pakal-popup-title" dir="rtl"><button type="button" className="pakalPopupClose" aria-label="סגירה" onClick={()=>setSelected(null)}><X/></button><div className="pakalPopupCategory">{selected.resource} · קלף {selected.number} · חפיסה {selected.deck}</div><h2 id="pakal-popup-title">{selected.title}</h2>
   <RouteFacts routeType={selected.routeType} distance={selected.distance} difficulty={selected.difficulty} season={selected.season} family={selected.family}/>
   <div className="pakalPopupInfo">{([['אזור בארץ',selected.region],['תיאור קצר',selected.description],['טיפ של פק״ל',selected.tip]] as [string,string|undefined][]).filter(([,v])=>v).map(([label,value])=><div key={label}><strong>{label}</strong><span>{value}</span></div>)}</div>
   <aside className="pakalSafety" aria-label="מידע חשוב לבטיחות המטיילים"><strong>⚠️ חשוב לפני היציאה לטיול</strong><p>המידע על המסלול, לרבות מרחק, קושי והתאמה למשפחות, הוא כללי ועשוי להשתנות. מסלולים עשויים להיסגר ללא הודעה מוקדמת. לפני היציאה יש לבדוק תחזית מזג אוויר, סכנת שיטפונות, מצב השבילים, מגבלות גישה והודעות הרשויות המוסמכות. יש להתאים את הטיול ליכולות המשתתפים ולהצטייד בהתאם. אין להיכנס למסלול סגור או מסוכן. ההחלטה לצאת וההתנהלות בשטח הן באחריות המטייל, בכפוף להוראות הדין.</p><a href="/terms" target="_blank" rel="noopener noreferrer">לתנאי השימוש והמידע המלא ←</a></aside>
   </div></div>}
  <style>{`
.routes .pakalCarouselNav{position:relative;display:flex;align-items:center;gap:10px}
.routes .pakalCarouselNav .pakalBigArrow{position:relative;z-index:5;flex:0 0 66px!important;width:66px!important;height:66px!important;min-width:66px!important;border-radius:50%!important;display:grid!important;place-items:center!important;background:#fff9ee!important;color:#244c35!important;border:3px solid #bc873c!important;box-shadow:0 5px 16px #39261630!important;cursor:pointer;transition:transform .18s,background .18s}
.routes .pakalCarouselNav .pakalBigArrow:hover{transform:scale(1.07);background:#f6e3bd!important}
.routes .pakalCarouselNav .pakalBigArrow:focus-visible{outline:3px solid #235e41;outline-offset:3px}
.routes .pakalCarouselNav .rail3d{flex:1;min-width:0;scrollbar-width:none;overflow-x:auto;scroll-behavior:auto}
.routes .pakalCarouselNav .rail3d::-webkit-scrollbar{display:none}
@media(max-width:760px){.routes .pakalCarouselNav{gap:3px}.routes .pakalCarouselNav .pakalBigArrow{flex-basis:48px!important;width:48px!important;min-width:48px!important;height:48px!important}.routes .pakalCarouselNav .pakalBigArrow svg{width:28px;height:28px}}
@media(prefers-reduced-motion:reduce){.routes .pakalCarouselNav .pakalBigArrow{transition:none}}
.routes .rail3d .routeCard{flex:0 0 clamp(170px,24vw,290px)!important;max-width:290px!important;width:clamp(170px,24vw,290px)!important;padding:0!important;display:flex;flex-direction:column;justify-content:flex-start;overflow:hidden}
.routes .rail3d .routeCard .pakalCardClick{display:block;width:100%;padding:0;margin:0;border:0;background:transparent;cursor:pointer;line-height:0}
.routes .rail3d .routeCard .photo{position:relative;width:100%;height:auto!important;aspect-ratio:182/267!important;overflow:hidden}
.routes .rail3d .routeCard .photo img{object-fit:fill!important;width:100%!important;height:100%!important}
.routes .rail3d .routeCard .routeActions{margin-top:0;padding:7px;gap:6px}
.routes .rail3d .routeCard .pakalCardClick:focus-visible{outline:3px solid #225b42;outline-offset:-4px}
.pakalPopupBackdrop{position:fixed;inset:0;z-index:10000;background:#160f0ac9;display:grid;place-items:center;padding:14px}
.pakalPopup{position:relative;width:min(100%,680px);max-height:88dvh;overflow:auto;background:linear-gradient(#fff8e8,#e6c693);border:5px double #93683b;border-radius:16px;padding:22px;text-align:right;box-shadow:0 24px 65px #0008}
.pakalPopup--food{background:linear-gradient(#fff8eb,#f3d5aa);border-color:#b8792b}
.pakalPopup--water{background:linear-gradient(#f2fbff,#b9deec);border-color:#327da4}
.pakalPopup--time{background:linear-gradient(#fffcef,#f4df98);border-color:#a47a20}
.pakalPopup--morale{background:linear-gradient(#f5fced,#c8dfb4);border-color:#487a43}
.pakalPopupCategory{text-align:center;font-weight:800;letter-spacing:.02em;color:#304d3b;margin:4px 48px 0}
.pakalPopup--water .pakalPopupInfo strong{color:#235c7c}
.pakalPopup--time .pakalPopupInfo strong{color:#77571b}
.pakalPopup--morale .pakalPopupInfo strong{color:#366335}
.pakalPopup--food .pakalPopupInfo strong{color:#81501c}
.pakalPopup h2{text-align:center;margin:12px 40px 20px;font-size:clamp(1.5rem,4vw,2.3rem)}
.pakalPopupClose{position:absolute;top:10px;left:10px;display:grid;place-items:center;width:44px;height:44px;border:1px solid #8b6038;border-radius:50%;background:#fff7e8;cursor:pointer}
.pakalPopupInfo>div{display:grid;grid-template-columns:minmax(110px,30%) 1fr;gap:12px;padding:11px 0;border-bottom:1px solid #b28c60;line-height:1.6}
.pakalPopupInfo strong{color:#39533c}.pakalPopup>p{font-size:.88rem;line-height:1.5}
.pakalSafety{margin-top:18px;padding:14px 16px;border:1px solid #a87635;border-right:5px solid #a87635;border-radius:12px;background:#fff9e9;color:#40351f;line-height:1.7}
.pakalSafety strong{display:block;font-size:1rem}.pakalSafety p{margin:8px 0;font-size:.9rem}.pakalSafety a{color:#23553b;font-weight:800;text-decoration:underline}
@media(max-width:760px){.routes .rail3d .routeCard{flex-basis:min(70vw,290px)!important;width:min(70vw,290px)!important}.pakalPopupInfo>div{grid-template-columns:1fr;gap:3px}}
`}</style>{notice&&<p className="routeNotice" role="status">{notice}</p>}
 </section>;
}
