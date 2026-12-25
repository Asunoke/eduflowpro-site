"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, GraduationCap } from "lucide-react";

const links = [{href:"/",label:"Accueil"},{href:"/fonctionnalites",label:"Fonctionnalités"},{href:"/tarifs",label:"Tarifs"},{href:"/a-propos",label:"À propos"}];
export function SiteHeader(){
 const path=usePathname();
 return <header className="topbar"><div className="container nav-inner">
  <Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={21}/></span><span>ediflow<span style={{color:"#1769e0"}}>pro</span></span></Link>
  <nav className="nav-links">{links.map(l=><Link key={l.href} href={l.href} style={{color:path===l.href?"#1769e0":undefined}}>{l.label}</Link>)}</nav>
  <Link href="/demo" className="btn btn-primary">Réserver une démo <ArrowUpRight size={15}/></Link>
 </div></header>
}