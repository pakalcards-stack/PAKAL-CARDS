'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';

const links=[
 {name:'דף הבית',url:'/',cls:'home'},
 {name:'על המשחק',url:'/#about',cls:'about'},
 {name:'איך משחקים?',url:'/rules',cls:'rules'},
 {name:'מסלולים',url:'/#routes',cls:'routes'},
 {name:'שאלות ותשובות',url:'/#faq',cls:'faq'},
 {name:'צור קשר',url:'https://wa.me/972546699435',cls:'contact'},
 {name:'סל קניות',url:'/#purchase',cls:'cart'}
];
export default function DesktopIsland(){
 const [open,setOpen]=useState(false);
 const ref=useRef<HTMLDivElement>(null);
 const pathname=usePathname();
 useEffect(()=>setOpen(false),[pathname]);
 useEffect(()=>{
  function outside(event:PointerEvent){if(ref.current&&!ref.current.contains(event.target as Node))setOpen(false)}
  function escape(event:KeyboardEvent){if(event.key==='Escape')setOpen(false)}
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)};
 },[]);
 return <div className="pakalIslandSlot">
  <nav className="pakalIsland" dir="rtl" aria-label="ניווט ראשי">
   {links.map(link=><a key={link.cls} className={`islandHit island-${link.cls}`} href={link.url} aria-label={link.name} title={link.name} {...(link.cls==='contact'?{target:'_blank',rel:'noopener noreferrer'}:{})}><span className="islandSrOnly">{link.name}</span></a>)}
   <div className="islandPurchase" ref={ref} onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <button type="button" aria-label="לרכישה" aria-haspopup="true" aria-expanded={open} aria-controls="pakal-purchase-options" onClick={()=>setOpen(value=>!value)}><span className="islandSrOnly">לרכישה</span></button>
    <div id="pakal-purchase-options" className="islandDrop" hidden={!open}>
     <a href="/purchase/private">רכישה פרטית</a>
     <a href="/purchase/business">רכישה עסקית</a>
    </div>
   </div>
  </nav>
 </div>;
}
