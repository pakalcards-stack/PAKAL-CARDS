'use client';
import {useEffect,useState} from 'react';

type Choice={necessary:true;analytics:boolean;marketing:boolean;updatedAt:string;version:1};
const KEY='pakal_cookie_preferences_v1';
const EVENT='pakal:consent-changed';
const base=()=>({necessary:true as const,analytics:false,marketing:false,updatedAt:new Date().toISOString(),version:1 as const});
function readChoice():Choice|null{
 try{const raw=localStorage.getItem(KEY);if(!raw)return null;const obj=JSON.parse(raw) as Partial<Choice>;if(obj.version!==1||typeof obj.analytics!=='boolean'||typeof obj.marketing!=='boolean')return null;return {...base(),analytics:obj.analytics,marketing:obj.marketing,updatedAt:typeof obj.updatedAt==='string'?obj.updatedAt:new Date().toISOString()}}catch{return null}
}
export default function CookiePreferences(){
 const [choice,setChoice]=useState<Choice|null>(null);
 const [ready,setReady]=useState(false);
 const [manage,setManage]=useState(false);
 const [analytics,setAnalytics]=useState(false);
 const [marketing,setMarketing]=useState(false);
 useEffect(()=>{const current=readChoice();setChoice(current);setAnalytics(current?.analytics??false);setMarketing(current?.marketing??false);setReady(true);
 const open=()=>setManage(true);window.addEventListener('pakal:open-cookie-settings',open);return()=>window.removeEventListener('pakal:open-cookie-settings',open)},[]);
 function save(a:boolean,m:boolean){const next:Choice={...base(),analytics:a,marketing:m};try{localStorage.setItem(KEY,JSON.stringify(next))}catch{}setChoice(next);setAnalytics(a);setMarketing(m);setManage(false);window.dispatchEvent(new CustomEvent(EVENT,{detail:next}));}
 if(!ready)return null;
 return <>
 <button type="button" className="pkCookieSettings" onClick={()=>setManage(true)} aria-label="פתיחת העדפות פרטיות ועוגיות">העדפות פרטיות</button>
 {(!choice||manage)&&<div className="pkCookieOverlay" role="presentation"><section className="pkCookieDialog" role="dialog" aria-modal="true" aria-labelledby="pk-cookie-title" dir="rtl">
 <h2 id="pk-cookie-title">העדפות פרטיות ועוגיות</h2>
 <p>האתר משתמש באחסון מקומי הנדרש, בין היתר, לשמירת התחברות והעדפות. ניתן לבחור אם לאפשר שימוש עתידי בכלי מדידה ושיווק לא חיוניים. לפי הקוד שנבדק עד כה, לא זוהו כלים כאלה, וייתכן שיידרש עדכון לאחר בדיקת יתר קובצי האתר.</p>
 {manage&&<div className="pkCookieOptions"><label><input type="checkbox" checked disabled/> אחסון חיוני לתפעול האתר (פעיל תמיד)</label><label><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/> מדידה ואנליטיקה לא חיוניות</label><label><input type="checkbox" checked={marketing} onChange={e=>setMarketing(e.target.checked)}/> פרסום ושיווק מותאם</label></div>}
 <div className="pkCookieButtons"><button type="button" onClick={()=>save(true,true)}>אישור הכול</button><button type="button" onClick={()=>save(false,false)}>דחיית הלא חיוניות</button>{manage?<button type="button" onClick={()=>save(analytics,marketing)}>שמירת בחירה</button>:<button type="button" onClick={()=>setManage(true)}>ניהול העדפות</button>}</div>
 <p className="pkCookieMore"><a href="/cookies">למדיניות העוגיות</a> · <a href="/privacy">למדיניות הפרטיות</a></p>
 </section></div>}
 <style>{` .pkCookieSettings{position:fixed;bottom:12px;left:12px;z-index:9000;background:#fff8e9;color:#284b35;border:1px solid #a67c46;border-radius:999px;padding:8px 13px;font:inherit;font-size:13px;cursor:pointer;box-shadow:0 2px 10px #0002}.pkCookieOverlay{position:fixed;inset:0;z-index:11000;background:#160f0acc;display:flex;align-items:center;justify-content:center;padding:16px}.pkCookieDialog{box-sizing:border-box;width:min(100%,590px);max-height:90dvh;overflow:auto;border:2px solid #a67c46;border-radius:18px;background:#fffaf0;color:#233e2c;padding:24px;box-shadow:0 18px 55px #0005;line-height:1.7}.pkCookieDialog h2{margin:0 0 10px;font-size:1.45rem}.pkCookieDialog p{margin:0 0 16px}.pkCookieOptions{display:grid;gap:12px;padding:12px;background:#f5ecd9;border-radius:12px;margin-bottom:16px}.pkCookieOptions label{display:flex;align-items:center;gap:9px}.pkCookieOptions input{width:18px;height:18px;accent-color:#315742}.pkCookieButtons{display:flex;gap:8px;flex-wrap:wrap}.pkCookieButtons button{flex:1 1 145px;min-height:44px;padding:9px 12px;background:#315742;color:white;border:1px solid #315742;border-radius:10px;font:inherit;font-weight:700;cursor:pointer}.pkCookieButtons button:nth-child(2){background:#fff;color:#315742}.pkCookieMore{margin:14px 0 0!important;font-size:.9rem}.pkCookieMore a{color:#285c44;text-decoration:underline}.pkCookieSettings:focus-visible,.pkCookieButtons button:focus-visible{outline:3px solid #a67c46;outline-offset:3px}@media(max-width:480px){.pkCookieDialog{padding:18px}.pkCookieSettings{font-size:12px}}`}</style>
 </>;
}
