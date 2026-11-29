import {NextRequest,NextResponse} from 'next/server';
import {createClient} from '@supabase/supabase-js';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 const token=request.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1];
 if(!url||!key)return NextResponse.json({error:'Supabase is not configured'},{status:503});
 if(!token)return NextResponse.json({error:'Login required'},{status:401});
 const client=createClient(url,key,{global:{headers:{Authorization:`Bearer ${token}`}},auth:{persistSession:false,autoRefreshToken:false}});
 const {data:{user},error:authError}=await client.auth.getUser(token);
 if(authError||!user)return NextResponse.json({error:'Invalid session'},{status:401});
 // Independent reads: missing route_details must never hide existing routes.
 const {data:routes,error:routesError}=await client.from('routes').select('id,title,description,image_url,sort_order,active').eq('active',true).order('sort_order');
 if(routesError)return NextResponse.json({error:'Could not load routes',detail:routesError.message},{status:500});
 const ids=(routes??[]).map(r=>r.id);
 let details:Record<string,unknown>[]=[];
 if(ids.length){
  const result=await client.from('route_details').select('route_id,location,arrival,difficulty,duration,distance,accessibility,equipment,notes,map_url').in('route_id',ids);
  if(!result.error)details=(result.data??[]) as Record<string,unknown>[];
 }
 const byId=new Map(details.map(d=>[String(d.route_id),d]));
 return NextResponse.json({routes:(routes??[]).map(r=>({...r,route_details:byId.get(String(r.id))??null}))},{headers:{'Cache-Control':'private, no-store'}});
}
