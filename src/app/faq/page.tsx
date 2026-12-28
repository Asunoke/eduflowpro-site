import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description: "Retrouvez les réponses aux questions fréquentes sur Eduflow Pro : gestion scolaire, installation, utilisateurs, démonstration, tarifs et accompagnement.",
  alternates: { canonical: "/faq" },
};

const questions = [
  ["À quels établissements s'adresse Eduflow Pro ?", "Eduflow Pro s'adresse aux établissements scolaires qui souhaitent organiser leurs dossiers élèves, classes, équipes, opérations financières et suivi pédagogique dans un environnement unifié."],
  ["Quels modules sont disponibles ?", "Le périmètre comprend notamment la gestion des élèves et familles, des classes, des enseignants, des notes et bulletins, des factures et paiements, des dépenses, des documents et des paramètres d'administration. Les modules et droits dépendent de la configuration du logiciel."],
  ["Eduflow Pro fonctionne-t-il hors ligne ?", "Eduflow Pro est conçu comme une application desktop avec une approche locale. Les modalités exactes de synchronisation et les services distants disponibles doivent être confirmés selon la version et le déploiement retenus."],
  ["Comment obtenir une démonstration ?", "Vous pouvez remplir le formulaire de démonstration. Il prépare un email avec les informations de votre établissement afin que notre équipe puisse revenir vers vous."],
  ["Combien coûte Eduflow Pro ?", "Les tarifs sont établis sur devis selon l'effectif, les modules, le nombre d'établissements et l'accompagnement demandé. Aucun prix public définitif n'est affiché pour le moment."],
  ["Proposez-vous l'installation et la formation ?", "Les modalités d'installation, de configuration, de formation et de support sont discutées avec chaque établissement avant toute proposition commerciale."],
  ["Mes données scolaires sont-elles protégées ?", "Le logiciel intègre des mécanismes locaux de contrôle d'accès et de protection. Les mesures exactes, les responsabilités de sauvegarde et les procédures de restauration doivent être examinées avec l'équipe avant un déploiement en production."],
  ["Puis-je demander une fonctionnalité spécifique ?", "Oui. Vous pouvez présenter votre besoin lors d'une demande de contact. L'équipe pourra étudier sa faisabilité et son périmètre."],
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(([q,a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function FAQPage() {
  return <>
    <section className="page-hero"><div className="container"><span className="kicker">Centre d'aide</span><h1>Les réponses à vos questions.</h1><p>Quelques repères pour mieux comprendre Eduflow Pro, son périmètre et les prochaines étapes.</p></div></section>
    <section className="section"><div className="container faq-list">{questions.map(([q,a],i)=><details className="faq-item" key={q}><summary><span className="faq-index">0{i+1}</span>{q}<span className="faq-plus">+</span></summary><p>{a}</p></details>)}</div></section>
    <section className="section section-soft"><div className="container"><div className="cta-band"><div><h2>Votre question n'est pas ici ?</h2><p>Décrivez votre besoin et échangeons sur votre établissement.</p></div><Link href="/contact" className="btn">Contacter l'équipe <ArrowUpRight size={15}/></Link></div></div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
  </>;
}
