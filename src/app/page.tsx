import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, Sparkles, Users, Wallet, FileText, CalendarDays, ChartNoAxesCombined, Smartphone, BookOpen, ClipboardList, Receipt, GraduationCap } from "lucide-react";
import { DashboardPreview } from "@/components/dashboard-preview";
import { ProductShot } from "@/components/product-shot";

export const metadata = {
  title: "Logiciel de gestion scolaire pour écoles au Mali et en Afrique",
  description: "Eduflow Pro centralise les élèves, familles, enseignants, frais scolaires, paiements, notes, bulletins, documents et opérations administratives de votre établissement.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Eduflow Pro — Le pilotage scolaire, plus clair",
    description: "Un logiciel de gestion scolaire pour organiser les équipes, les finances et la vie pédagogique de votre établissement.",
    type: "website",
  },
};

const features = [
  { icon: Users, title: "Élèves, familles & classes", desc: "Centralisez les inscriptions, dossiers élèves, responsables, classes et informations administratives." },
  { icon: Wallet, title: "Facturation & paiements", desc: "Suivez les frais de scolarité, factures, règlements, reçus, réductions et journaux de paiement." },
  { icon: BookOpen, title: "Notes & bulletins", desc: "Organisez les évaluations, matières, coefficients, résultats et éditions de bulletins." },
  { icon: CalendarDays, title: "Vie scolaire & planning", desc: "Coordonnez les enseignants, emplois du temps, calendrier et activités de l'établissement." },
  { icon: FileText, title: "Documents & impressions", desc: "Préparez les documents scolaires, utilisez des modèles et exportez les informations utiles." },
  { icon: ShieldCheck, title: "Administration & accès", desc: "Organisez les comptes, rôles, autorisations, paramètres et opérations de suivi." },
  { icon: Receipt, title: "Dépenses & suivi financier", desc: "Structurez les dépenses et consultez les informations financières de l'établissement." },
  { icon: ClipboardList, title: "Personnel & rémunérations", desc: "Gérez les informations du personnel et les opérations de paie selon votre configuration." },
  { icon: ChartNoAxesCombined, title: "Tableaux de bord", desc: "Retrouvez les informations clés de gestion dans des vues pensées pour les responsables." },
];

const audiences = [
  ["Direction", "Une vision d'ensemble pour suivre l'activité et prendre des décisions."],
  ["Administration", "Des dossiers centralisés et des opérations quotidiennes mieux organisées."],
  ["Comptabilité", "Un suivi plus lisible des factures, règlements, reçus et dépenses."],
  ["Équipe pédagogique", "Les informations scolaires et les résultats accessibles selon les droits attribués."],
];

export default function Home() {
  return <>
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow"><i className="dot"/> Le logiciel de gestion scolaire</span>
          <h1>Pilotez votre établissement avec <span className="gradient-text">plus de clarté.</span></h1>
          <p className="lead">Eduflow Pro réunit la gestion des élèves, des équipes, des finances et de la vie pédagogique dans un seul environnement de travail.</p>
          <div className="hero-actions">
            <Link href="/demo" className="btn btn-primary">Demander une démonstration <ArrowUpRight size={16}/></Link>
            <Link href="/fonctionnalites" className="btn btn-outline">Explorer les fonctionnalités</Link>
          </div>
          <div className="trust-line"><ShieldCheck size={16} color="#159b80"/> Conçu pour les réalités des établissements scolaires.</div>
        </div>
        <DashboardPreview/>
      </div>
    </section>

    <section className="proof-strip"><div className="container proof-inner"><span>UNE PLATEFORME</span><b>Administrative</b><i/><b>Financière</b><i/><b>Pédagogique</b><i/><b>Collaborative</b></div></section>

    <section className="section">
      <div className="container">
        <div className="section-head"><span className="kicker">Un environnement unifié</span><h2>Les opérations de votre école, au même endroit.</h2><p>Moins de dispersion entre les fichiers et les outils. Une organisation plus cohérente pour les équipes qui font fonctionner l'établissement.</p></div>
        <div className="features-grid">{features.map(f=><article className="feature-card" key={f.title}><div className="feature-icon"><f.icon size={20}/></div><h3>{f.title}</h3><p>{f.desc}</p></article>)}</div>
      </div>
    </section>

    <section className="section section-soft"><div className="container split">
      <div><span className="kicker">Pilotage & visibilité</span><h2>Une lecture plus claire de votre établissement.</h2><p className="muted">Les responsables peuvent retrouver les informations de gestion dans des vues structurées, sans multiplier les fichiers et les ressaisies.</p>
        <div className="check-list">{["Suivre les effectifs et les dossiers scolaires","Consulter les factures et les paiements enregistrés","Repérer les opérations qui nécessitent un suivi","Adapter les accès aux responsabilités de chaque utilisateur"].map(t=><div className="check-item" key={t}><span className="check-icon"><Check size={13}/></span>{t}</div>)}</div>
        <Link href="/fonctionnalites" className="btn btn-soft" style={{marginTop:28}}>Découvrir les modules <ArrowRight size={15}/></Link>
      </div>
      <ProductShot title="Vue de gestion" subtitle="Illustration de l'organisation des informations"/>
    </div></section>

    <section className="section"><div className="container">
      <div className="section-head"><span className="kicker">Pour vos équipes</span><h2>Un outil pensé pour les responsabilités de chacun.</h2><p>Eduflow Pro accompagne les différents métiers de l'établissement, avec des accès organisés selon les rôles et les autorisations configurés.</p></div>
      <div className="audience-grid">{audiences.map(([name,desc],i)=><article className="audience-card" key={name}><span className="audience-number">0{i+1}</span><h3>{name}</h3><p>{desc}</p></article>)}</div>
    </div></section>

    <section className="section section-soft"><div className="container split">
      <ProductShot title="Dossiers scolaires" subtitle="Exemple illustratif d'un espace de gestion"/>
      <div><span className="kicker">Accompagnement</span><h2>Découvrez le logiciel avec votre propre contexte.</h2><p className="muted">Chaque établissement a son organisation, ses niveaux et ses procédures. Une démonstration permet de parcourir les modules pertinents et de discuter du déploiement.</p>
        <div className="check-list"><div className="check-item"><span className="check-icon"><Sparkles size={13}/></span>Présentation guidée des modules</div><div className="check-item"><span className="check-icon"><Smartphone size={13}/></span>Échange sur vos usages et votre organisation</div><div className="check-item"><span className="check-icon"><ShieldCheck size={13}/></span>Discussion sur l'installation et l'accompagnement</div></div>
        <Link href="/demo" className="btn btn-primary" style={{marginTop:28}}>Planifier une démonstration <ArrowUpRight size={15}/></Link>
      </div>
    </div></section>

    <section className="section"><div className="container"><div className="section-head"><span className="kicker">Offres & déploiement</span><h2>Une proposition adaptée à votre établissement.</h2><p>Le périmètre, les modalités d'installation et l'accompagnement sont étudiés avec vous. Les tarifs sont communiqués sur devis.</p></div>
      <div className="pricing-grid">{[{n:"Starter",d:"Pour structurer les opérations essentielles",items:["Gestion des élèves et classes","Dossiers administratifs","Tableau de bord essentiel","Prise en main"]},{n:"Professional",d:"Pour centraliser la gestion quotidienne",items:["Modules scolaires et pédagogiques","Finances et paiements","Documents et rapports","Accompagnement renforcé"],popular:true},{n:"Enterprise",d:"Pour les organisations avec des besoins spécifiques",items:["Paramétrage adapté","Étude multi-établissements","Plan de déploiement","Accompagnement dédié"]}].map(x=><div className={"price-card"+(x.popular?" popular":"")} key={x.n}>{x.popular&&<span className="popular-tag">OFFRE COMPLÈTE</span>}<div className="price-name">{x.n}</div><p className="price-desc">{x.d}</p><div className="price-amount" style={{fontSize:27}}>Sur devis</div><div className="price-note">Selon le périmètre et l'accompagnement</div><ul className="price-list">{x.items.map(i=><li key={i}><Check size={14}/>{i}</li>)}</ul><Link href={"/demo?offre="+x.n.toLowerCase()} className={x.popular?"btn btn-primary":"btn btn-outline"} style={{width:"100%"}}>Demander une proposition <ArrowRight size={14}/></Link></div>)}</div>
    </div></section>

    <section className="section section-soft"><div className="container"><div className="cta-band"><div><h2>Et si la gestion de votre école devenait plus simple ?</h2><p>Présentez-nous votre établissement et vos priorités. Construisons une démonstration utile.</p></div><Link href="/demo" className="btn">Demander une démo <ArrowUpRight size={15}/></Link></div></div></section>
  </>;
}
