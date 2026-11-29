import {NextRequest,NextResponse} from 'next/server';
import {createClient} from '@supabase/supabase-js';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest){
 const token=request.headers.get('authorization')?.replace(/^Bearer\s+/i,'');
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key)return NextResponse.json({error:'שירות המסלולים אינו מוגדר'},{status:503});
 if(!token)return NextResponse.json({error:'נדרשת התחברות'},{status:401});
 const authClient=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:{user},error:authError}=await authClient.auth.getUser(token);
 if(authError||!user)return NextResponse.json({error:'התחברות אינה תקפה'},{status:401});
 const client=createClient(url,key,{global:{headers:{Authorization:`Bearer ${token}`}},auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await client.from('routes').select('id,title,description,image_url,sort_order,active,route_details(location,arrival,difficulty,duration,distance,accessibility,equipment,notes,map_url)').eq('active',true).order('sort_order');
 if(error)return NextResponse.json({error:'לא ניתן לטעון מסלולים. בדקו שה-SQL הופעל.'},{status:500});
 return NextResponse.json({routes:data??[]},{headers:{'Cache-Control':'private, no-store'}});
}
