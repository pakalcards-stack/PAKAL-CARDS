'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import {Menu,X,Home,ShoppingBag} from 'lucide-react';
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
 const [mobileOpen,setMobileOpen]=useState(false);
 const ref=useRef<HTMLElement>(null);
 const path=usePathname();
 useEffect(()=>{setOpen(false);setMobileOpen(false)},[path]);
 useEffect(()=>{const close=(e:PointerEvent)=>{if(ref.current&&!ref.current.contains(e.target as Node)){setOpen(false);setMobileOpen(false)}};const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);setMobileOpen(false)}};document.addEventListener('pointerdown',close);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',escape)}},[]);
 const closeAll=()=>{setOpen(false);setMobileOpen(false)};
 return <div className="pakalNavSpacer">
  <nav className="pakalNavFixed" aria-label="ניווט ראשי" dir="rtl" ref={ref}>
   <div className="pakalNavScroller"><div className="pakalNavArtwork">
    {items.map(item=><a key={item.label} className="pakalNavHit" style={{left:`${item.left}%`,width:`${item.width}%`}} href={item.href} aria-label={item.label} title={item.label} onClick={closeAll}><span className="pakalNavSrOnly">{item.label}</span></a>)}
    <div className="pakalNavPurchase"><button type="button" aria-label="לרכישה" aria-haspopup="true" aria-expanded={open} aria-controls="pakal-purchase-options" onClick={()=>{setOpen(v=>!v);setMobileOpen(false)}}><span className="pakalNavSrOnly">לרכישה</span></button></div>
   </div></div>
   <div className="pakalMobileBar"><a href="/" className="pakalMobileHome" onClick={closeAll}><Home size={21}/> דף הבית</a><button type="button" className="pakalMobileBuy" aria-expanded={open} aria-controls="pakal-purchase-options" onClick={()=>{setOpen(v=>!v);setMobileOpen(false)}}><ShoppingBag size={20}/> לרכישה</button><button type="button" className="pakalMobileToggle" aria-expanded={mobileOpen} aria-controls="pakal-mobile-links" onClick={()=>{setMobileOpen(v=>!v);setOpen(false)}}>{mobileOpen?<X size={22}/>:<Menu size={22}/>} תפריט</button></div>
   {mobileOpen&&<div id="pakal-mobile-links" className="pakalMobilePanel">{items.filter(x=>x.href!=='/').map(item=><a key={item.label} href={item.href} onClick={closeAll}>{item.label}</a>)}</div>}
   {open&&<div className="pakalNavDropdown" id="pakal-purchase-options" dir="rtl"><a href="/purchase/private" onClick={closeAll}>רכישה פרטית</a><a href="/purchase/business" onClick={closeAll}>רכישה עסקית</a></div>}
  </nav>
 </div>;
}
