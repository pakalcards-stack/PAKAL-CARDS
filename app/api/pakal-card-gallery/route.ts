import {NextRequest,NextResponse} from 'next/server';
import {createClient} from '@supabase/supabase-js';
import routes from '@/data/pakal-card-routes.json';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 const token=request.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1];
 if(!url||!key)return NextResponse.json({error:'Supabase is not configured'},{status:503});
 if(!token)return NextResponse.json({error:'Login required'},{status:401});
 const client=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:{user},error}=await client.auth.getUser(token);
 if(error||!user)return NextResponse.json({error:'Invalid session'},{status:401});
 return NextResponse.json({routes},{headers:{'Cache-Control':'private, no-store'}});
}
