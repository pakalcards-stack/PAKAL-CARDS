'use client';
import {useEffect,useState} from 'react';
import {db} from '@/components/SiteAuth';
export default function EditablePurchaseText({field,initial}:{field:string;initial:string}){
 const [admin,setAdmin]=useState(false),[text,setText]=useState(initial),[edit,setEdit]=useState(false);
 useEffect(()=>{let live=true;async function load(){if(!db)return;const {data:{user}}=await db.auth.getUser();if(!user)return;const {data}=await db.rpc('is_admin');if(live)setAdmin(data===true)}void load();return()=>{live=false}},[]);
 return <span>{text}{admin&&<button type="button" aria-expanded={edit} aria-controls={`purchase-edit-${field}`} aria-label={`עריכת תוכן: ${field}`} onClick={()=>setEdit(!edit)} style={{marginInlineStart:10,fontSize:12}}>עריכה</button>}{admin&&edit&&<span id={`purchase-edit-${field}`} style={{display:'block'}}><textarea aria-label={`תוכן לעריכה: ${field}`} value={text} onChange={e=>setText(e.target.value)} style={{width:'100%',fontSize:16}}/><small>תצוגה מקומית בלבד. שמירה לכל המבקרים מחייבת חיבור לטבלת תוכן ב-Supabase.</small></span>}</span>
}
