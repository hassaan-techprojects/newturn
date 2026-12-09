"use client";
import {useRouter} from "next/navigation";
import {LogOut} from "lucide-react";
export default function LogoutButton(){const router=useRouter();async function logout(){await fetch("/api/auth/logout",{method:"POST"});router.push("/account");router.refresh();}return <button onClick={logout} className="admin-nav-item border-0 bg-transparent w-100 text-start"><LogOut size={18}/> Sign out</button>;}