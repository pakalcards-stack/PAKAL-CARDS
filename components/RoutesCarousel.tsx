'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,ImagePlus,Pencil,Trash2,X,Check} from 'lucide-react';
import {db} from './SiteAuth';
import cardDetails from '@/data/pakal-card-routes.json';
type Route={card_id?:string;id:string;title:string;description:string;image_url:string;sort_order:number;active:boolean};
const cardCatalog=cardDetails.map(c=>({...c,image_url:c.image_url.replace(/\.png$/i,'.webp')}));
const catalogByImage=new Map(cardCatalog.map(c=>[c.image_url,c]));
const catalogById=new Map(cardCatalog.map(c=>[c.id,c]));
const canonical=(image:string)=>catalogByImage.get(image.replace(/\.png$/i,'.webp'));
const resolveCard=(r:Route)=>catalogById.get(r.card_id||'')||canonical(r.image_url);
const examples:Route[]=cardCatalog.slice(0,4).map((c,i)=>({id:c.id,title:c.title,description:c.description,image_url:c.image_url,sort_order:i,active:true}));
const empty={title:'',description:'',image_url:''};
export default function RoutesCarousel(){
 const[items,setItems]=useState<Route[]>(examples),[admin,setAdmin]=useState(false),[editing,setEditing]=useState<string|null>(null),[selected,setSelected]=useState<(typeof cardDetails)[number]|null>(null),[form,setForm]=useState(empty),[busy,setBusy]=useState(false),[notice,setNotice]=useState('');const rail=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!db)return;void reload();void refreshAdmin();const{data}=db.auth.onAuthStateChange(()=>{void refreshAdmin()});return()=>data.subscription.unsubscribe()},[]);
 async function reload(){if(!db)return;const{data,error}=await db.from('routes').select('id,title,description,image_url,sort_order,active').eq('active',true).order('sort_order');if(error){setNotice('טעינת המסלולים נכשלה.');return}const existing=(data||[]) as Route[];
 const valid=existing.flatMap(r=>{const c=resolveCard(r);return c?[{...r,card_id:c.id,title:c.title,image_url:c.image_url,description:c.description}]:[]});
 if(valid.length!==existing.length)setNotice('חלק מהמסלולים הישנים אינם מקושרים לקלף מוכר ולא יוצגו עד לבחירה מחדש באדמין.');
 setItems(existing.length?valid:examples)}
 async function refreshAdmin(){if(!db)return;const{data:{user}}=await db.auth.getUser();if(!user){setAdmin(false);return}const{data,error}=await db.rpc('is_admin');setAdmin(!error&&data===true)}
 function edit(x?:Route){if(!admin)return;setEditing(x?.id||'new');setForm(x?{title:x.title,description:x.description,image_url:x.image_url}:{...empty,...cardCatalog[0]});setNotice('')}

 async function save(){if(!db||!admin||!editing)return;if(!Boolean(canonical(form.image_url))){setNotice('יש להזין שם מסלול ותמונה.');return}setBusy(true);setNotice('');try{const chosen=canonical(form.image_url)!;const payload={title:chosen.title,description:chosen.description,image_url:chosen.image_url};const response=editing==='new'?await db.from('routes').insert({...payload,sort_order:items.length,active:true}):await db.from('routes').update(payload).eq('id',editing);if(response.error)throw response.error;setEditing(null);await reload()}catch(e){setNotice('השמירה נכשלה: '+(e instanceof Error?e.message:'שגיאה'))}finally{setBusy(false)}}
 async function remove(x:Route){if(!db||!admin||!confirm(`למחוק את ״${x.title}״?`))return;setBusy(true);try{const{error}=await db.from('routes').delete().eq('id',x.id);if(error)throw error;await reload()}catch(e){setNotice('המחיקה נכשלה: '+(e instanceof Error?e.message:'שגיאה'))}finally{setBusy(false)}}

 const carouselIndex=useRef(0);
 const carouselTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const alignCard=(index:number,behavior:ScrollBehavior='auto')=>{
  const el=rail.current;if(!el)return;
  const cards=el.querySelectorAll<HTMLElement>('.routeCard');
  const card=cards[index];if(!card)return;
  const box=el.getBoundingClientRect(),r=card.getBoundingClientRect();
  el.scrollBy({left:r.left+r.width/2-box.left-box.width/2,behavior});
 };
 useEffect(()=>{
  carouselIndex.current=items.length;
  const id=requestAnimationFrame(()=>requestAnimationFrame(()=>alignCard(items.length)));
  return ()=>{cancelAnimationFrame(id);if(carouselTimer.current)clearTimeout(carouselTimer.current)};
 },[items.length]);
 function moveCarousel(direction:-1|1){
  const n=items.length;if(n<2)return;
  if(carouselTimer.current)clearTimeout(carouselTimer.current);
  // One click advances one entire card, regardless of its width.
  carouselIndex.current+=direction;
  alignCard(carouselIndex.current,'smooth');
  carouselTimer.current=setTimeout(()=>{
   const normalized=((carouselIndex.current%n)+n)%n;
   carouselIndex.current=n+normalized;
   // Reposition to the identical card in the middle copy without animation.
   alignCard(carouselIndex.current,'instant');
  },520);
 }
 return <section id="routes" className="routes"><div className="routesHeading"><h2>מסלולים</h2><p>גלו מקומות ומסלולים ברחבי הארץ</p>{admin&&<button className="routeAdd" onClick={()=>edit()}><ImagePlus size={19}/>הוספת מסלול</button>}</div><a href="/routes-gallery" className="routeAllLink" style={{display:"table",margin:"12px auto 24px",padding:"12px 28px",border:"1px solid #a67c46",borderRadius:999,color:"#315742",background:"#fff8e9",fontWeight:700,textDecoration:"none"}}>לכל המסלולים ←</a><div className="carousel pakalCarouselNav"><button type="button" className="carouselArrow pakalBigArrow" aria-label="הקודם" onClick={()=>moveCarousel(-1)}><ChevronRight size={36} strokeWidth={2.6}/></button><div className="rail rail3d" ref={rail} style={{scrollSnapType:"none"}}>{(items.length>1?[...items,...items,...items]:items).map((x,copyIndex)=><article className="routeCard" key={`${x.id}-${copyIndex}`}><button type="button" className="pakalCardClick" aria-label={`פרטי המסלול: ${x.title}`} onClick={()=>{const c=resolveCard(x);if(c)setSelected(c);else setNotice('פרטי המסלול אינם זמינים')}}><div className="photo"><Image src={x.image_url} alt={x.title} fill sizes="(max-width:760px) 82vw, 340px" style={{objectFit:"contain"}} unoptimized={x.image_url.startsWith('https://')}/></div></button>{admin&&<div className="routeActions"><button onClick={()=>edit(x)}><Pencil size={16}/>עריכה</button><button onClick={()=>void remove(x)} disabled={busy}><Trash2 size={16}/>מחיקה</button></div>}</article>)}{items.length===0&&<p>אין מסלולים להצגה.</p>}</div><button type="button" className="carouselArrow pakalBigArrow" aria-label="הבא" onClick={()=>moveCarousel(1)}><ChevronLeft size={36} strokeWidth={2.6}/></button></div>{editing&&admin&&<div className="routeEditorBackdrop"><div className="routeEditor" role="dialog" aria-modal="true" aria-labelledby="route-editor"><div className="routeEditorHead"><h3 id="route-editor">{editing==='new'?'הוספת מסלול':'עריכת מסלול'}</h3><button onClick={()=>setEditing(null)} aria-label="סגירה"><X/></button></div><label>בחרו קלף מהגלריה<select value={form.image_url} onChange={e=>{const c=canonical(e.target.value);if(c)setForm({title:c.title,description:c.description,image_url:c.image_url})}}>{cardCatalog.map(c=><option key={c.id} value={c.image_url}>{c.title}</option>)}</select></label>{form.image_url&&<div className="routePreview"><img src={form.image_url} alt="תצוגה מקדימה"/></div>}<div className="routeEditorButtons"><button onClick={()=>setEditing(null)}>ביטול</button><button disabled={busy} onClick={()=>void save()}><Check size={17}/>{busy?'שומר...':'שמירה'}</button></div></div></div>}{selected&&<div className="pakalPopupBackdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className="pakalPopup" role="dialog" aria-modal="true" aria-labelledby="pakal-popup-title" dir="rtl"><button type="button" className="pakalPopupClose" aria-label="סגירה" onClick={()=>setSelected(null)}><X/></button><h2 id="pakal-popup-title">{selected.title}</h2><div className="pakalPopupInfo">{selected.region&&<div><strong>אזור בארץ</strong><span>{selected.region}</span></div>}{selected.routeType&&<div><strong>סוג מסלול</strong><span>{selected.routeType}</span></div>}{selected.distance&&<div><strong>אורך בק״מ</strong><span>{selected.distance}</span></div>}{selected.difficulty&&<div><strong>רמת קושי</strong><span>{selected.difficulty}</span></div>}{selected.season&&<div><strong>עונה מומלצת</strong><span>{selected.season}</span></div>}{selected.family&&<div><strong>התאמה למשפחות עם ילדים</strong><span>{selected.family}</span></div>}{selected.description&&<div><strong>תיאור קצר</strong><span>{selected.description}</span></div>}{selected.tip&&<div><strong>טיפ של פק״ל</strong><span>{selected.tip}</span></div>}</div><p>יש לבדוק תנאי שטח והנחיות הרשויות לפני יציאה.</p></div></div>}<style>{`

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
.pakalPopup h2{text-align:center;margin:12px 40px 20px;font-size:clamp(1.5rem,4vw,2.3rem)}
.pakalPopupClose{position:absolute;top:10px;left:10px;display:grid;place-items:center;width:44px;height:44px;border:1px solid #8b6038;border-radius:50%;background:#fff7e8;cursor:pointer}
.pakalPopupInfo>div{display:grid;grid-template-columns:minmax(110px,30%) 1fr;gap:12px;padding:11px 0;border-bottom:1px solid #b28c60;line-height:1.6}
.pakalPopupInfo strong{color:#39533c}.pakalPopup>p{font-size:.88rem;line-height:1.5}
@media(max-width:760px){.routes .rail3d .routeCard{flex-basis:min(70vw,290px)!important;width:min(70vw,290px)!important}.pakalPopupInfo>div{grid-template-columns:1fr;gap:3px}}
`}</style>{notice&&<p className="routeNotice" role="status">{notice}</p>}</section>
}
