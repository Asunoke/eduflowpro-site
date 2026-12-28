import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, GraduationCap, Layers3, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos d'Eduflow Pro",
  description: "Eduflow Pro est un logiciel de gestion scolaire développé par Florynx Labs pour aider les établissements à structurer leurs opérations administratives, financières et pédagogiques.",
  alternates: { canonical: "/a-propos" },
};

const principles = [
  { icon: Building2, title: "Pensé pour les établissements", text: "Les workflows et les modules répondent aux besoins quotidiens des directions, administrations, équipes pédagogiques et services financiers." },
  { icon: Layers3, title: "Une gestion plus cohérente", text: "Les informations scolaires, administratives et financières sont réunies dans un même environnement de travail." },
  { icon: ShieldCheck, title: "Des accès organisés", text: "Les rôles et autorisations permettent d'adapter l'accès aux informations aux responsabilités de chaque utilisateur." },
];

export default function AboutPage() {
  return <>
    <section className="page-hero"><div className="container"><span className="kicker">À propos</span><h1>Une technologie utile au quotidien des écoles.</h1><p>Eduflow Pro est un logiciel de gestion scolaire développé par Florynx Labs pour aider les établissements à mieux organiser leurs opérations et leurs informations.</p></div></section>
    <section className="section"><div className="container"><div className="about-intro"><div><span className="kicker">Notre mission</span><h2>Donner aux équipes éducatives un environnement de gestion plus lisible.</h2></div><p className="muted">La gestion d'un établissement implique de nombreuses opérations : inscriptions, dossiers, frais, paiements, évaluations, bulletins, documents et coordination des équipes. Eduflow Pro vise à réduire la dispersion de ces tâches et à faciliter le suivi au quotidien.</p></div>
      <div className="audience-grid">{principles.map((p,i)=><article className="audience-card" key={p.title}><span className="feature-icon"><p.icon size={20}/></span><span className="audience-number">0{i+1}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}</div>
    </div></section>
    <section className="section section-soft"><div className="container split"><div><span className="kicker">Éditeur</span><h2>Développé par Florynx Labs.</h2><p className="muted">Florynx Labs conçoit des logiciels et des solutions technologiques. Eduflow Pro s'inscrit dans cette démarche : construire des outils métiers concrets, adaptés aux organisations et pensés pour évoluer avec leurs besoins.</p><Link href="https://github.com/Florynx-labs/eduflowpro" className="btn btn-outline" target="_blank" rel="noreferrer">Découvrir l'éditeur <ArrowUpRight size={15}/></Link></div><div className="about-product-mark"><GraduationCap size={44}/><b>Eduflow Pro</b><span>School management software</span></div></div></section>
    <section className="section"><div className="container"><div className="cta-band"><div><h2>Découvrez Eduflow Pro avec votre équipe.</h2><p>Parlons de votre organisation et des modules qui vous seraient utiles.</p></div><Link href="/demo" className="btn">Demander une démonstration <ArrowUpRight size={15}/></Link></div></div></section>
  </>;
}
