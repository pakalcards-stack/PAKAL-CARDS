'use client';
import {useState} from 'react';
export default function PurchaseMenu(){
 const [open,setOpen]=useState(false);
 return <div className="purchaseMenu" dir="rtl" onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
  <button type="button" aria-haspopup="true" aria-expanded={open} aria-controls="purchase-submenu" onClick={()=>setOpen(v=>!v)}>לרכישה <span aria-hidden="true">⌄</span></button>
  <div id="purchase-submenu" className="purchaseSubmenu" hidden={!open}>
   <a href="/purchase/private">רכישה פרטית</a>
   <a href="/purchase/business">רכישה עסקית</a>
  </div>
 </div>;
}
