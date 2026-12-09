import {createHmac,timingSafeEqual} from "node:crypto";
import {cookies} from "next/headers";
import {redirect} from "next/navigation";
export type SessionUser={id:string;email:string;name:string;role:"admin"|"customer"};
export const sessionCookie="newturn_session";
function secret(){const value=process.env.AUTH_SECRET;if(!value||value.length<32)throw new Error("AUTH_SECRET must contain at least 32 characters.");return value;}
function signature(value:string){return createHmac("sha256",secret()).update(value).digest("base64url");}
export function createSessionToken(user:SessionUser){const payload=Buffer.from(JSON.stringify({...user,exp:Date.now()+604800000})).toString("base64url");return payload+"."+signature(payload);}
export function verifySessionToken(token:string):SessionUser|null{try{const [payload,supplied]=token.split(".");if(!payload||!supplied)return null;const expected=signature(payload),a=Buffer.from(supplied),b=Buffer.from(expected);if(a.length!==b.length||!timingSafeEqual(a,b))return null;const data=JSON.parse(Buffer.from(payload,"base64url").toString("utf8"));if(typeof data.exp!=="number"||data.exp<Date.now()||(data.role!=="admin"&&data.role!=="customer"))return null;return{id:String(data.id),email:String(data.email),name:String(data.name),role:data.role};}catch{return null;}}
export async function getCurrentUser(){const jar=await cookies();const token=jar.get(sessionCookie)?.value;return token?verifySessionToken(token):null;}
export async function requireRole(role:"admin"|"customer"){const user=await getCurrentUser();if(!user)redirect("/account");if(user.role!==role)redirect(user.role==="admin"?"/admin":"/dashboard");return user;}