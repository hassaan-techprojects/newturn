"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";

export default function AccountPage() {
 const router=useRouter();
 const [mode,setMode]=useState<"login"|"register">("login");
 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [error,setError]=useState(false);
 async function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();setBusy(true);setMessage("");setError(false);
  try {
   const response=await fetch(mode==="login"?"/api/auth/login":"/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(mode==="login"?{email,password}:{name,email,password})});
   const data=await response.json();if(!response.ok)throw new Error(data.message||"Something went wrong.");
   if(mode==="register"){setMode("login");setPassword("");setMessage("Your account is ready. Sign in to continue.");}
   else router.push(data.redirectTo);
  } catch(e) {setError(true);setMessage(e instanceof Error?e.message:"Unable to continue.");}
  finally {setBusy(false);}
 }
 return <main className="auth-wrap">
  <section className="auth-panel align-items-center"><div className="w-100" style={{maxWidth:480}}>
   <Link href="/" className="brand-mark mb-5"><span className="brand-symbol">N</span> newturn</Link>
   <div className="auth-card"><div className="eyebrow mb-3">Welcome to NewTurn</div>
    <h1 className="h2 fw-bold mb-2" style={{color:"var(--navy)"}}>{mode==="login"?"Welcome back.":"Create your account."}</h1>
    <p className="muted mb-4">{mode==="login"?"Sign in to continue to your NewTurn account.":"Create a customer account to start selling your phone."}</p>
    <div className="d-flex rounded-3 p-1 mb-4" style={{background:"#f4f1e9"}}>
     <button type="button" className={"btn flex-fill "+(mode==="login"?"btn-amber":"")} onClick={()=>{setMode("login");setMessage("");}}>Sign in</button>
     <button type="button" className={"btn flex-fill "+(mode==="register"?"btn-amber":"")} onClick={()=>{setMode("register");setMessage("");}}>Create account</button>
    </div>
    <form onSubmit={submit}>
     {mode==="register"&&<div className="mb-3"><label className="form-label fw-semibold">Full name</label><input className="form-control" value={name} onChange={e=>setName(e.target.value)} autoComplete="name" required minLength={2}/></div>}
     <div className="mb-3"><label className="form-label fw-semibold">Email address</label><input className="form-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required/></div>
     <div className="mb-3"><label className="form-label fw-semibold">Password</label><input className="form-control" type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="login"?"current-password":"new-password"} required minLength={mode==="register"?10:1}/>{mode==="register"&&<div className="form-text">Use at least 10 characters.</div>}</div>
     {message&&<div className={"alert "+(error?"alert-danger":"alert-success")} role="alert">{message}</div>}
     <button className="btn btn-amber w-100 mt-2" disabled={busy}>{busy?"Please wait…":mode==="login"?"Sign in securely":"Create account"} <ArrowRight size={17} className="ms-2"/></button>
    </form>
    <div className="text-center mt-4 small text-secondary"><ShieldCheck size={15} className="me-1"/> Secure role-based access</div>
   </div>
   <Link href="/" className="d-inline-flex align-items-center gap-2 mt-4 small fw-semibold"><ArrowLeft size={15}/> Back to home</Link>
  </div></section>
  <aside className="auth-aside"><div className="brand-mark"><span className="brand-symbol">N</span> newturn</div><div style={{position:"relative",zIndex:1,maxWidth:500}}><div className="eyebrow mb-4">A fresh start for your device</div><h2 className="display-4 fw-bold mb-4" style={{letterSpacing:"-.06em"}}>Your next chapter begins with a better turn.</h2><p className="text-white-50 fs-5">One account for your selling journey, application updates and pickup details.</p></div><div className="small text-white-50" style={{position:"relative",zIndex:1}}>NewTurn · Sell smarter. Move forward.</div></aside>
 </main>;
}