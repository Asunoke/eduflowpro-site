"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [{href:"/",label:"Accueil"},{href:"/fonctionnalites",label:"Fonctionnalités"},{href:"/tarifs",label:"Offres"},{href:"/a-propos",label:"À propos"},{href:"/faq",label:"FAQ"}];
export function SiteHeader(){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 return <header className="topbar"><div className="container nav-inner">
  <Link href="/" className="brand" onClick={()=>setOpen(false)}><Image src="/eduflow-pro-logo.svg" alt="" width={42} height={42} priority className="h-10 w-10 rounded-xl object-cover"/><span>Eduflow <span style={{color:"#1769e0"}}>Pro</span></span></Link>
  <nav className="nav-links" aria-label="Navigation principale">{links.map(l=><Link key={l.href} href={l.href} aria-current={path===l.href?"page":undefined} style={{color:path===l.href?"#1769e0":undefined}}>{l.label}</Link>)}</nav>
  <div className="nav-actions"><Link href="/demo" className="btn btn-primary">Demander une démo <ArrowUpRight size={15}/></Link><button className="mobile-menu" aria-label={open?"Fermer le menu":"Ouvrir le menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={21}/>:<Menu size={21}/>}</button></div>
 </div>{open&&<nav className="mobile-nav container" aria-label="Navigation mobile">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} aria-current={path===l.href?"page":undefined}>{l.label}</Link>)}<Link className="mobile-nav-cta" href="/demo" onClick={()=>setOpen(false)}>Demander une démonstration <ArrowUpRight size={15}/></Link></nav>}</header>
}