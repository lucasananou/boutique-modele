import type { Article } from "./types";
import { info, taillesDe } from "../catalog";
import { Cite, enBonnet, F, Liste } from "../complements";
import { eur } from "../prix";
import { BONNETS, modeles } from "../tailles";

const suite = (t: string[]) => (t.length > 1 ? `${t[0]} à ${t[t.length - 1]}` : t[0]);
const avec = (m: { infos: [string, string][] }) => m.infos.some(([l, v]) => l === "Armature" && v === "Avec armature");

export const armature: Article = {
  slug: "soutien-gorge-avec-ou-sans-armature",
  titre: "Forte poitrine : soutien-gorge avec ou sans armature ?",
  seo: "Soutien-gorge avec ou sans armature pour forte poitrine",
  meta: "Forte poitrine : ce que change une armature, jusqu’à quel bonnet on peut s’en passer, et ce que dit la recherche sur l’idée reçue du cancer du sein.",
  chapo: "Les deux sont possibles jusqu’au bonnet J dans notre sélection. Au-delà, l’armature l’emporte, faute de modèles sans. Avant le J, le choix tient à ce que vous supportez sur la peau et au vêtement que vous portez dessus.",
  carte: "Avec ou sans armature ?", resume: "Ce que l’armature change, lettre par lettre.",
  date: "2026-12-23",
  image: { src: "armature", alt: "Deux soutiens-gorge noirs portés : Amande, lisse et sans armature, puis Chêne, à dentelle et avec armature", legende: "Amande, sans armature, et Chêne, avec. Photos du fabricant." },
  sections: [
    { id: "role", h: "À quoi sert une armature ?", court: "Son rôle", corps: () => <>
      <p>C’est un arc rigide glissé sous le bonnet. Il dessine le contour de la poitrine, sépare les deux seins et empêche le bas du bonnet de s’écraser. La bande, elle, tient l’ensemble : avec ou sans armature, un tour de dos trop large ne tient rien.</p>
      <p>Bien placée, l’armature suit la base du sein et repose à plat sur le buste. Si elle appuie sur la poitrine ou s’en écarte, <strong>c’est le plus souvent que le bonnet est trop petit</strong>, pas que l’armature est mauvaise. C’est ce qu’indique le guide d’essayage d’Elomi : montez d’une taille de bonnet.</p></> },
    { id: "comparer", h: "Avec ou sans : ce qui change vraiment", court: "Comparer", corps: () => <>
      <div className="tableau"><table><thead><tr><th scope="col">Ce qui compte pour vous</th><th scope="col">Avec armature</th><th scope="col">Sans armature</th></tr></thead><tbody>
        <tr><th scope="row">Séparer les seins</th><td>Oui, le milieu se pose à plat</td><td>Peu, ils restent plus proches</td></tr>
        <tr><th scope="row">La forme sous un vêtement</th><td>Plus dessinée</td><td>Plus naturelle</td></tr>
        <tr><th scope="row">Le contact</th><td>Un arc à sentir, ou à oublier si la taille est juste</td><td>Aucun fil sous le bonnet</td></tr>
        <tr><th scope="row">Ce qui tient</th><td>La bande et l’arc</td><td>La bande, la coupe et les bretelles</td></tr>
        <tr><th scope="row">Le choix après le J</th><td>Oui</td><td>Aucun modèle ici</td></tr>
      </tbody></table></div>
      <p>Sans armature, l’ajustement pardonne moins : la bande fait tout le travail. Vérifiez-la d’abord avec <a href="/conseils/soutien-gorge-qui-remonte-dans-le-dos">le test des deux doigts</a>.</p></> },
    { id: "lettre", h: "Jusqu’à quel bonnet peut-on s’en passer ?", court: "Bonnet par bonnet", corps: (l) => <>
      <p>Voici, lettre par lettre, combien de nos modèles sont annoncés sans armature par leur fabricant :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Bonnet</th><th scope="col">Tous les modèles</th><th scope="col">Sans armature</th><th scope="col">Avec, annoncée</th></tr></thead><tbody>{BONNETS.map((b) => { const x = enBonnet(l, b), s = x.filter((m) => m.sans); return <tr key={b}><th scope="row"><a href={`/bonnet-${b.toLowerCase()}`}>{b}</a></th><td>{x.length}</td><td>{s.length ? s.map((m, i) => <span key={m.id}>{i ? ", " : ""}<F m={m} /></span>) : "aucun"}</td><td>{x.filter(avec).length}</td></tr>; })}</tbody></table></div>
      <p>Les colonnes ne s’additionnent pas : pour {modeles(l.filter((m) => !m.sans && !avec(m)).length)}, le fabricant ne précise rien et nous l’écrivons sur la fiche. Ne lisez pas ce silence comme « sans armature ».</p></> },
    { id: "modeles", h: "Nos trois modèles sans armature, comparés", court: "Les trois modèles", corps: (l) => <>
      <div className="tableau"><table><thead><tr><th scope="col">Modèle</th><th scope="col">Forme</th><th scope="col">Bretelles</th><th scope="col">Tailles</th><th scope="col">Prix</th></tr></thead><tbody>{l.filter((m) => m.sans).map((m) => { const t = taillesDe(m), d = [...new Set(t.map((x) => +x.slice(0, -1)))].sort((a, b) => a - b).map(String), b = [...new Set(t.map((x) => x.slice(-1)))].sort(); return <tr key={m.id}><th scope="row"><F m={m} /></th><td>{m.coque === "mousse" ? "Mousse fine et dentelle" : m.nom === "Roseau" ? "Brassière moulée, voile en haut" : "Lisse, base renforcée"}</td><td>{info(m, "Bretelles").replace(", non amovibles", "")}</td><td>{suite(d)}, {suite(b)}</td><td><span className="nc">{eur(m.prix)}</span></td></tr>; })}</tbody></table></div>
      <p><Cite l={l} n="Amande" /> et <Cite l={l} n="Roseau" /> gardent une baleine sur le côté, sous le bras, d’après le fabricant. <Cite l={l} n="Anémone" /> n’en a pas du tout : c’est le plus dépouillé, mais il s’arrête au bonnet G. Tous les trois ont des <a href="/bretelles-larges">bretelles larges</a>.</p></> },
    { id: "avis", h: "L’armature est-elle dangereuse ?", court: "Une idée reçue", corps: () => <>
      <p>On lit parfois qu’elle favoriserait le cancer du sein. Une étude américaine publiée en 2014 a comparé 1 044 femmes atteintes et 469 femmes non atteintes, âgées de 55 à 74 ans. Elle n’a trouvé <strong>aucun lien</strong> avec le port d’un soutien-gorge, avec ou sans armature, ni avec le nombre d’heures par jour ou la taille du bonnet.</p>
      <p>Nous ne donnons pas d’avis médical. En cas de douleur, de grossesse, d’allaitement ou après une opération, demandez à votre médecin ou à votre sage-femme ce qui vous convient.</p></> },
    { id: "choisir", h: "Comment trancher ?", court: "Trancher", corps: (l) => <>
      <p>Essayez une journée entière, pas cinq minutes. Un modèle avec armature se juge au milieu du buste et sous le bras. Un modèle sans se juge en fin de journée : la bande est-elle encore à sa place ?</p>
      <p>Rien n’empêche d’avoir les deux : une armature pour les vêtements ajustés, un modèle sans pour la maison. Le rayon <a href="/sans-armature">sans armature</a> est à prix unique. Pour l’autre côté, commencez par les gammes les plus larges : <Liste l={l.filter(avec).sort((a, b) => taillesDe(b).length - taillesDe(a).length).slice(0, 3)} />.</p></> },
  ],
  methode: <>Les comptes viennent des fiches des fabricants, reprises dans notre catalogue et calculées en direct. Le tableau de comparaison décrit la construction des modèles ; ce n’est pas un essai porté. L’étude est citée d’après son résumé publié, qui porte sur des femmes ménopausées de la région de Seattle : 454 et 590 cas de deux formes de cancer invasif, et 469 témoins.</>,
  sources: [["https://pubmed.ncbi.nlm.nih.gov/25192706/", "Chen, Malone et Li, 2014, Cancer Epidemiology, Biomarkers & Prevention"], ["https://www.elomilingerie.com/pages/bra-fitting-guide", "Elomi, guide d’essayage"]],
  modeles: ["Amande", "Roseau", "Anémone", "Chêne"],
  rayons: [["/sans-armature", "Sans armature"], ["/bretelles-larges", "Bretelles larges"], ["/bonnet-j", "Bonnet J"], ["/soutiens-gorge-noirs", "En noir"]],
};
