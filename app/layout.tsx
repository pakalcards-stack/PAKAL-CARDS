import type {Metadata} from 'next';
import CookiePreferences from '@/components/CookiePreferences';
import './globals.css';

export const metadata:Metadata={title:'פק״ל | נהנים בכל דרך',description:'משחק הקלפים למטיילים בארץ'};

export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="he" dir="rtl"><body>{children}<CookiePreferences/></body></html>;
}
