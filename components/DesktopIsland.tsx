'use client';
import {useEffect,useRef,useState} from 'react';
import {Menu,X,ChevronDown} from 'lucide-react';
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
 const [mobileOpen,setMobileOpen]=useState(false);
 const [mobilePurchaseOpen,setMobilePurchaseOpen]=useState(false);
 const ref=useRef<HTMLDivElement>(null);
 const pathname=usePathname();
 useEffect(()=>{setOpen(false);setMobileOpen(false);setMobilePurchaseOpen(false)},[pathname]);
 useEffect(()=>{
  function outside(event:PointerEvent){if(ref.current&&!ref.current.contains(event.target as Node))setOpen(false)}
  function escape(event:KeyboardEvent){if(event.key==='Escape')setOpen(false)}
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)};
 },[]);
 return <div className="pakalIslandSlot">
  <div className="pakalMobileBar" dir="rtl"><a href="/" className="pakalMobileBrand">פק״ל · נהנים בכל דרך</a><div className="pakalMobileActions"><div className="pakalMobilePurchase"><button type="button" className="pakalMobilePurchaseButton" aria-expanded={mobilePurchaseOpen} aria-controls="pakal-mobile-purchase-options" onClick={()=>{setMobilePurchaseOpen(v=>!v);setMobileOpen(false)}}>לרכישה <ChevronDown size={15}/></button><div id="pakal-mobile-purchase-options" className="pakalMobilePurchaseOptions" hidden={!mobilePurchaseOpen}><a href="/purchase/private" onClick={()=>setMobilePurchaseOpen(false)}>רכישה פרטית</a><a href="/purchase/business" onClick={()=>setMobilePurchaseOpen(false)}>רכישה עסקית</a></div></div><button type="button" aria-label={mobileOpen?"סגירת תפריט":"פתיחת תפריט"} aria-expanded={mobileOpen} aria-controls="pakal-mobile-links" onClick={()=>{setMobileOpen(v=>!v);setMobilePurchaseOpen(false)}}>{mobileOpen?<X size={24}/>:<Menu size={24}/>}</button></div></div>
  <nav id="pakal-mobile-links" className="pakalMobileLinks" dir="rtl" aria-label="ניווט ראשי בנייד" hidden={!mobileOpen}>
   {links.map(link=><a key={link.cls} href={link.url} onClick={()=>setMobileOpen(false)} {...(link.cls==='contact'?{target:'_blank',rel:'noopener noreferrer'}:{})}>{link.name}</a>)}
   <details><summary>לרכישה <ChevronDown size={17}/></summary><a href="/purchase/private" onClick={()=>setMobileOpen(false)}>רכישה פרטית</a><a href="/purchase/business" onClick={()=>setMobileOpen(false)}>רכישה עסקית</a></details>
  </nav>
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
