import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Offres et tarifs du logiciel de gestion scolaire",
  description: "Découvrez les formules d'accompagnement Eduflow Pro. Une proposition sur devis selon vos effectifs, modules, établissements et besoins de déploiement.",
  alternates: { canonical: "/tarifs" },
};

const plans=[
  {name:"Starter",desc:"Pour structurer les opérations essentielles",features:["Gestion des élèves et classes","Dossiers administratifs","Tableau de bord essentiel","Accompagnement à la prise en main"]},
  {name:"Professional",desc:"Pour centraliser la gestion quotidienne",features:["Modules scolaires et pédagogiques","Finances, factures et paiements","Documents et rapports","Accompagnement renforcé"],popular:true},
  {name:"Enterprise",desc:"Pour les organisations avec des besoins spécifiques",features:["Paramétrage adapté","Étude multi-établissements","Plan de déploiement personnalisé","Accompagnement dédié"]},
];

export default function Pricing(){
 return <>
  <section className="page-hero"><div className="container"><span className="kicker">Offres & accompagnement</span><h1>Une formule adaptée à votre établissement.</h1><p>Le périmètre, les modalités d'installation et l'accompagnement sont étudiés avec vous pour établir une proposition claire.</p></div></section>
  <section className="section"><div className="container"><div className="pricing-grid">{plans.map(p=><article className={"price-card"+(p.popular?" popular":"")} key={p.name}>{p.popular&&<span className="popular-tag">OFFRE COMPLÈTE</span>}<h2 className="price-name">{p.name}</h2><p className="price-desc">{p.desc}</p><div className="price-amount" style={{fontSize:27}}>Sur devis</div><p className="price-note">Selon le périmètre et l'accompagnement</p><ul className="price-list">{p.features.map(f=><li key={f}><Check size={14}/>{f}</li>)}</ul><Link href={"/demo?offre="+p.name.toLowerCase()} className={p.popular?"btn btn-primary":"btn btn-outline"} style={{width:"100%"}}>Demander une proposition <ArrowRight size={14}/></Link></article>)}</div><p className="note" style={{textAlign:"center",marginTop:25}}>Les tarifs, limites d'utilisation, frais d'installation et conditions de renouvellement sont communiqués dans une proposition commerciale personnalisée.</p></div></section>
  <section className="section section-soft"><div className="container" style={{maxWidth:760,textAlign:"center"}}><h2>Un besoin particulier ?</h2><p className="muted">Pour un groupe scolaire, plusieurs établissements ou une intégration spécifique, notre équipe peut étudier un périmètre adapté.</p><Link href="/contact" className="btn btn-primary" style={{marginTop:15}}>Contacter l'équipe</Link></div></section>
 </>;
}
