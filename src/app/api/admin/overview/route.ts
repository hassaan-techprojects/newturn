import {NextResponse} from "next/server";
import {getCollection} from "@/lib/db";
import {getCurrentUser} from "@/lib/session";
export const runtime="nodejs";
export async function GET(){
 const user=await getCurrentUser();if(!user||user.role!=="admin")return NextResponse.json({message:"Forbidden"},{status:403});
 try{
  const [total,pending,completed,customers,brands,models]=await Promise.all([
   getCollection("applications").then(c=>c.countDocuments({})),
   getCollection("applications").then(c=>c.countDocuments({status:{$in:["New","Interested","Pending"]}})),
   getCollection("applications").then(c=>c.countDocuments({status:"Completed"})),
   getCollection("users").then(c=>c.countDocuments({role:"customer"})),
   getCollection("brands").then(c=>c.countDocuments({is_active:true})),
   getCollection("phone_models").then(c=>c.countDocuments({is_active:true,network_type:"5G"}))
  ]);
  return NextResponse.json({totalApplications:total,pendingApplications:pending,completedApplications:completed,customers,activeBrands:brands,active5GModels:models});
 }catch(error){console.error("Admin overview error:",error);return NextResponse.json({message:"Could not load dashboard statistics."},{status:503});}
}