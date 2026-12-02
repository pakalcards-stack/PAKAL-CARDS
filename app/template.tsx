'use client';
import type {ReactNode} from 'react';
import {usePathname} from 'next/navigation';
import {useState} from 'react';

export default function Template({children}:{children:ReactNode}){
 const pathname=usePathname();const [open,setOpen]=useState(false);
 const links=[['/terms','תקנון האתר'],['/privacy','מדיניות פרטיות'],['/accessibility','הצהרת נגישות']];
 return <>
  {pathname==='/'&&<div className="pakalPurchaseOverlay" dir="rtl" onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
   <button type="button" aria-haspopup="true" aria-expanded={open} aria-controls="pakal-purchase-options" onClick={()=>setOpen(v=>!v)}>לרכישה <span aria-hidden="true">⌄</span></button>
   <div id="pakal-purchase-options" className="pakalPurchaseOptions" hidden={!open}><a href="/purchase/private">רכישה פרטית</a><a href="/purchase/business">רכישה עסקית</a></div>
  </div>}
  {children}
  <footer dir="rtl" aria-label="קישורים משפטיים" style={{width:'100%',background:'#302015',color:'#fff0d1',borderTop:'4px solid #ae864f',padding:'28px 16px 22px',textAlign:'center',boxSizing:'border-box'}}>
   <nav aria-label="מסמכי האתר" style={{display:'flex',flexWrap:'wrap',justifyContent:'center',alignItems:'center',gap:'12px 20px',maxWidth:850,margin:'0 auto'}}>{links.map(([href,label])=><a key={href} href={href} style={{display:'inline-flex',justifyContent:'center',alignItems:'center',minHeight:44,padding:'9px 17px',color:'#fff0d1',border:'1px solid #c4a16e',borderRadius:9,background:'#513821',fontSize:16,fontWeight:700,textDecoration:'none',lineHeight:1.3}}>{label}</a>)}</nav>
   <p style={{margin:'18px 0 0',fontSize:13,opacity:.85}}>פק״ל · נהנים בכל דרך</p>
  </footer>
  <style>{`
   .pakalPurchaseOverlay{position:fixed;z-index:900;top:0;right:58.5%;width:11%;height:clamp(65px,8vw,130px);display:flex;align-items:center;justify-content:center;font-family:Arial,'Noto Sans Hebrew',sans-serif}
   .pakalPurchaseOverlay>button{width:100%;height:100%;border:0;border-inline:1px solid #a79c8555;background:#eee8dbeF;color:#243c23;font:800 clamp(14px,1.55vw,25px) Arial,'Noto Sans Hebrew',sans-serif;cursor:pointer;white-space:nowrap}
   .pakalPurchaseOverlay>button:hover,.pakalPurchaseOverlay>button:focus-visible{background:#e2d3b7;outline:2px solid #2b6041;outline-offset:-2px}
   .pakalPurchaseOptions{position:absolute;top:100%;right:0;min-width:185px;background:#fff4dc;border:2px solid #96774b;border-radius:0 0 12px 12px;box-shadow:0 12px 24px #281c1255;overflow:hidden}
   .pakalPurchaseOptions[hidden]{display:none}
   .pakalPurchaseOptions a{display:block;padding:14px 18px;min-height:46px;color:#243c23;font-size:16px;font-weight:800;text-align:right}
   .pakalPurchaseOptions a:hover,.pakalPurchaseOptions a:focus-visible{background:#e5d0a6;outline:2px solid #2b6041;outline-offset:-2px}
   @media(max-width:760px){.pakalPurchaseOverlay{display:none!important}}
  `}</style>
 </>;
}
