import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
export const metadata:Metadata={title:"Contact"};
export default function Contact(){return <><section className="page-hero"><div className="container"><span className="kicker">Contact</span><h1 style={{fontSize:48}}>Parlons de votre établissement.</h1><p>Une question, une demande commerciale ou un besoin d'accompagnement ? Écrivez-nous.</p></div></section><section className="section section-soft"><div className="container"><LeadForm mode="contact"/></div></section></>}