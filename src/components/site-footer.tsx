import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function SiteFooter(){return <footer className="footer"><div className="container">
 <div className="footer-grid">
  <div><Link href="/" className="brand" style={{color:"#fff"}}><Image src="/eduflow-pro-logo.svg" alt="" width={36} height={36} className="h-9 w-9 rounded-xl object-cover"/>Eduflow Pro</Link><p style={{maxWidth:260}}>Le pilotage des opérations scolaires, administratives, pédagogiques et financières dans un environnement unifié.</p></div>
  <div className="footer-col"><h4>Plateforme</h4><Link href="/fonctionnalites">Fonctionnalités</Link><Link href="/tarifs">Tarifs</Link><Link href="/demo">Demander une démo</Link></div>
  <div className="footer-col"><h4>Découvrir</h4><Link href="/a-propos">À propos</Link><Link href="/contact">Contact</Link><Link href="/faq">FAQ</Link></div>
  <div className="footer-col"><h4>Parlons de votre école</h4><p>Une question ou un projet ? Notre équipe vous accompagne dans la découverte d'Eduflow Pro.</p><Link href="/demo" style={{color:"#fff",fontWeight:700}}>Planifier un échange <ArrowUpRight size={13}/></Link></div>
 </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Eduflow Pro. Tous droits réservés.</span><span>Une solution développée avec soin par Florynx Labs.</span></div>
 </div></footer>}