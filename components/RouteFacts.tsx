import Image from 'next/image';
import './RouteFacts.css';

type Facts={routeType?:string;distance?:string;difficulty?:string;season?:string;family?:string};
const fields=[
 {key:'routeType',title:'סוג מסלול',image:'route-type.png'},
 {key:'distance',title:'מרחק',image:'distance.png'},
 {key:'difficulty',title:'קושי',image:'difficulty.png'},
 {key:'season',title:'עונה',image:'season.png'},
 {key:'family',title:'משפחות',image:'family.png'},
] as const;
export default function RouteFacts({routeType,distance,difficulty,season,family}:Facts){
 const facts={routeType,distance,difficulty,season,family};
 return <div className="pakalRouteFacts" dir="rtl" aria-label="נתוני המסלול">
  {fields.filter(f=>Boolean(facts[f.key])).map(f=><div className="pakalRouteFact" key={f.key}>
   <Image src={'/assets/route-facts/'+f.image} alt="" width={34} height={34} unoptimized className="pakalRouteFactIcon"/>
   <strong>{f.title}</strong><span>{facts[f.key]}</span>
  </div>)}
 </div>;
}
