'use client';
import Image from 'next/image';
import {useState} from 'react';
import {Menu,X,ShoppingCart,Home} from 'lucide-react';
export default function Header(){
 const [open,setOpen]=useState(false);
 const links=[['/#about','על המשחק'],['/rules','איך משחקים?'],['/#routes','מסלולים'],['/#faq','שאלות ותשובות'],['/#contact','צור קשר']];
 return <header className="header" style={{isolation:'isolate'}}>
  <a href="/" className="logo" onClick={()=>setOpen(false)} style={{display:'block',position:'relative',width:112,height:56,flexShrink:0,overflow:'hidden'}}><Image src="/assets/logo.png" alt="פק״ל" fill priority sizes="112px" style={{objectFit:'contain'}}/></a>
  <nav className={open?'open':''} id="main-nav"><a className="homeLink" href="/" onClick={()=>setOpen(false)}><Home/>דף הבית</a>{links.map(([href,label])=><a href={href} key={href} onClick={()=>setOpen(false)} {...(href.startsWith('https:')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{label}</a>)}</nav>
  <a className="cart" href="/#purchase" aria-label="סל קניות"><ShoppingCart/></a>
  <button type="button" className="menu" aria-label={open?'סגירת תפריט':'פתיחת תפריט'} aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </header>;
}
