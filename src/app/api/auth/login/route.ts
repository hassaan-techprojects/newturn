import {NextRequest,NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {getCollection} from "@/lib/db";
import {createSessionToken,sessionCookie,type SessionUser} from "@/lib/session";
export const runtime="nodejs";
export async function POST(request:NextRequest){
 try{
  const body=await request.json();const email=String(body.email??"").trim().toLowerCase();const password=String(body.password??"");
  if(!email||!password)return NextResponse.json({message:"Enter your email and password."},{status:400});
  const user=await(await getCollection("users")).findOne({email});
  if(!user||typeof user.passwordHash!=="string"||!(await bcrypt.compare(password,user.passwordHash)))return NextResponse.json({message:"Email or password is incorrect."},{status:401});
  const role=user.role==="admin"?"admin":"customer";
  const sessionUser:SessionUser={id:String(user._id),email,name:String(user.name??"NewTurn user"),role};
  const response=NextResponse.json({success:true,role,redirectTo:role==="admin"?"/admin":"/dashboard"});
  response.cookies.set(sessionCookie,createSessionToken(sessionUser),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:604800});
  return response;
 }catch(error){console.error("Login error:",error);return NextResponse.json({message:"Sign-in unavailable. Check database and authentication configuration."},{status:503});}
}