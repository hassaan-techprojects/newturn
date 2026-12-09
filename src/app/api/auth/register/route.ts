import {NextRequest,NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {getCollection} from "@/lib/db";
export const runtime="nodejs";
export async function POST(request:NextRequest){
 try{
  const body=await request.json();const name=String(body.name??"").trim();const email=String(body.email??"").trim().toLowerCase();const password=String(body.password??"");
  if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||password.length<10)return NextResponse.json({message:"Enter a name, valid email and password with at least 10 characters."},{status:400});
  const users=await getCollection("users");if(await users.findOne({email}))return NextResponse.json({message:"An account with this email already exists."},{status:409});
  await users.insertOne({name,email,passwordHash:await bcrypt.hash(password,12),role:"customer",createdAt:new Date(),updatedAt:new Date()});
  return NextResponse.json({success:true,message:"Account created. You can now sign in."},{status:201});
 }catch(error){console.error("Registration error:",error);return NextResponse.json({message:"Registration unavailable. Check MongoDB configuration."},{status:503});}
}