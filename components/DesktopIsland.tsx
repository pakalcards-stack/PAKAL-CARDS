'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
const items=[
 {label:'דף הבית',href:'/',left:80.7,width:19.3},
 {label:'על המשחק',href:'/#about',left:67.8,width:12.9},
 {label:'איך משחקים?',href:'/rules',left:53.6,width:14.2},
 {label:'מסלולים',href:'/#routes',left:43.2,width:10.4},
 {label:'שאלות ותשובות',href:'/#faq',left:18.2,width:15.3},
 {label:'צור קשר',href:'/#contact',left:8.4,width:9.8},
 {label:'סל קניות',href:'/#purchase',left:0,width:8.4},
];
export default function DesktopIsland(){
 const [open,setOpen]=useState(false);
 const ref=useRef<HTMLDivElement>(null);
 const path=usePathname();
 useEffect(()=>setOpen(false),[path]);
 useEffect(()=>{const close=(e:PointerEvent)=>{if(ref.current&&!ref.current.contains(e.target as Node))setOpen(false)};const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};document.addEventListener('pointerdown',close);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',escape)}},[]);
 return <div className="pakalNavSpacer">
  <nav className="pakalNavFixed" aria-label="ניווט ראשי" dir="rtl">
   <div className="pakalNavScroller">
    <div className="pakalNavArtwork">
     {items.map(item=><a key={item.label} className="pakalNavHit" style={{left:`${item.left}%`,width:`${item.width}%`}} href={item.href} aria-label={item.label} title={item.label}><span className="pakalNavSrOnly">{item.label}</span></a>)}
     <div className="pakalNavPurchase" ref={ref}>
      <button type="button" aria-label="לרכישה" aria-haspopup="true" aria-expanded={open} aria-controls="pakal-purchase-options" onClick={()=>setOpen(v=>!v)}><span className="pakalNavSrOnly">לרכישה</span></button>
     </div>
    </div>
   </div>
   {open&&<div className="pakalNavDropdown" id="pakal-purchase-options" dir="rtl"><a href="/purchase/private" onClick={()=>setOpen(false)}>רכישה פרטית</a><a href="/purchase/business" onClick={()=>setOpen(false)}>רכישה עסקית</a></div>}
  </nav>
 </div>;
}
