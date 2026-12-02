'use client';
import {useState} from 'react';
const items=[{label:'דף הבית',href:'/',cls:'home'},{label:'על המשחק',href:'/#about',cls:'about'},{label:'איך משחקים?',href:'/rules',cls:'rules'},{label:'מסלולים',href:'/#routes',cls:'routes'},{label:'שאלות ותשובות',href:'/#faq',cls:'faq'},{label:'צור קשר',href:'https://wa.me/972546699435',cls:'contact'},{label:'סל קניות',href:'/#purchase',cls:'cart'}];
export default function DesktopIsland(){
 const [open,setOpen]=useState(false);
 return <nav className="pakalIsland" dir="rtl" aria-label="ניווט ראשי">
  {items.map(item=><a key={item.cls} className={`islandHit island-${item.cls}`} href={item.href} aria-label={item.label} title={item.label} {...(item.cls==='contact'?{target:'_blank',rel:'noopener noreferrer'}:{})}><span className="srOnly">{item.label}</span></a>)}
  <div className="islandPurchase" onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
   <button type="button" aria-label="לרכישה" aria-haspopup="true" aria-expanded={open} aria-controls="pakal-purchase-options" onClick={()=>setOpen(v=>!v)}><span className="srOnly">לרכישה</span></button>
   <div id="pakal-purchase-options" className="islandDrop" hidden={!open}><a href="/purchase/private">רכישה פרטית</a><a href="/purchase/business">רכישה עסקית</a></div>
  </div>
 </nav>;
}
