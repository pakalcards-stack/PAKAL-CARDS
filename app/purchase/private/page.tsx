import Link from 'next/link';
export const metadata = { title: 'רכישה פרטית | פק״ל' };
export default function Page() {
 return <main dir="rtl" style={{minHeight:'85vh',background:'linear-gradient(#f8ecd5,#e5c69d)',padding:'48px 20px',color:'#3f2a19',textAlign:'center'}}>
  <div style={{maxWidth:740,margin:'0 auto',padding:'40px 20px',background:'#fff8e9',border:'3px double #947047',borderRadius:20}}>
   <h1 style={{fontSize:'clamp(2rem,6vw,3.5rem)',marginBottom:18}}>רכישה פרטית</h1>
   <h2 style={{fontSize:'1.35rem',fontWeight:500}}>עמוד הרכישה הפרטית של פק״ל</h2>
   <p style={{fontSize:'1.15rem',lineHeight:1.8}}>אפשרות הרכישה תיפתח כאן בהמשך. כרגע אין באתר תשלום או הזמנה דרך עמוד זה.</p>
   <Link href="/" style={{display:'inline-block',marginTop:22,color:'#235a3d',fontWeight:800}}>חזרה לדף הבית ←</Link>
  </div>
 </main>;
}
