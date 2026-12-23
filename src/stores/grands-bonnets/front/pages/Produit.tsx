import { notFound } from "next/navigation";
import type { SearchParams } from "@/stores/front";
import { productLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page, { maTaille } from "../Page";
import { Fil, Ld, type Etape } from "../blocs";
import { FilLd } from "../conseils";
import { CONSEILS_FICHES } from "../conseils-fiches";
import { Fiche } from "../Fiche";
import { Proches } from "../Selection";
import { cartes, DETAILS, info, modelesEnVente, taillesDe, type Modele } from "../catalog";
import { BONNETS, COULEUR, DETAIL, DOS, rayonDuType } from "../contenus";
import { PORT } from "../port";
import { dessous, poitrine } from "../tailles";

/** « F à K », « F, H à J » : lettres disponibles, trous compris. */
function lettres(l: string[]): string {
  const g: string[][] = [];
  for (const b of BONNETS) if (l.includes(b)) { const d = g[g.length - 1]; if (d && BONNETS.indexOf(d[d.length - 1]) === BONNETS.indexOf(b) - 1) d.push(b); else g.push([b]); }
  return g.map((x) => (x.length > 2 ? `${x[0]} à ${x[x.length - 1]}` : x.join(", "))).join(", ");
}
/** Guide utile pour ce modèle. */
function guides(m: Modele): [string, string][] {
  const t = taillesDe(m), l: [string, string][] = [];
  if (m.sans || info(m, "Armature") === "Non précisée par le fabricant") l.push(["/conseils/soutien-gorge-avec-ou-sans-armature", "avec ou sans armature"]);
  if (m.coque === "moulee" || m.nom === "Perle") l.push(["/conseils/bonnet-moule-mousse-ou-souple", "moulé, mousse ou souple"]);
  if (/élastique|extensible/.test(m.texte.join(" ") + m.court) && !m.sans) l.push(["/conseils/soutien-gorge-qui-baille", "un bonnet qui bâille"]);
  if (t.some((x) => x.startsWith("80"))) l.push(["/conseils/soutien-gorge-qui-remonte-dans-le-dos", "une bande qui remonte"]);
  l.push(["/conseils/taille-soutien-gorge-uk-us-france", "convertir une taille étrangère"]);
  return l.slice(0, 2);
}
const mots = (s: string) => s.toLowerCase().split(/[ ,’']+/).filter((w) => w.length > 4 && !["soutien-gorge", "bonnet"].includes(w));

/** Tous les autres modèles, du plus proche au plus éloigné ; la taille est filtrée ensuite, côté navigateur. */
function classer(m: Modele, tout: Modele[]): Modele[] {
  const w = new Set(mots(m.type)), fam = new Set(m.couleurs.map((c) => c.fam));
  const note = (x: Modele) => (x.coque === m.coque ? 3 : 0) + (x.sans === m.sans ? (m.sans ? 6 : 1) : 0) + (x.couleurs.some((c) => fam.has(c.fam)) ? 2 : 0) + mots(x.type).filter((y) => w.has(y)).length * 2 - Math.abs(x.prix - m.prix) / 800;
  return tout.filter((x) => x.id !== m.id).map((x) => ({ x, s: note(x) })).sort((a, b) => b.s - a.s).map((y) => y.x);
}

export default async function Produit({ slug, sp }: { slug: string; sp: SearchParams }) {
  const [tout, taille] = await Promise.all([modelesEnVente(), maTaille()]);
  const m = tout.find((x) => x.slug === slug);
  if (!m) notFound();
  const origin = await requestOrigin();
  const r = rayonDuType(m.coque), voulue = Array.isArray(sp.couleur) ? sp.couleur[0] : sp.couleur;
  // Couleur du lien ; sinon la première qui existe dans la taille gardée ; sinon la première.
  let depart = m.couleurs.findIndex((c) => c.cle === voulue);
  if (depart < 0) depart = Math.max(0, m.couleurs.findIndex((c) => c.tailles.some((t) => t[0] === taille)));
  const etapes: Etape[] = [["Soutiens-gorge", "/soutiens-gorge"], [r.nom, `/${r.slug}`], [m.nom, `/produit/${m.slug}`]];
  const ts = taillesDe(m), dos = DOS.filter((d) => ts.some((t) => t.slice(0, -1) === d)), cm = ts.map((t) => poitrine(t.slice(0, -1), t.slice(-1)));
  const haut = BONNETS.filter((b) => ts.some((t) => t.endsWith(b))).slice(-1)[0];
  const aussi = [[`bonnet ${haut}`, `/bonnet-${haut.toLowerCase()}`], ...(m.sans ? [["sans armature", "/sans-armature"]] : []), ...COULEUR.filter((c) => m.couleurs.some((x) => x.fam === c.f.couleur)).map((c) => [c.nom.toLowerCase(), `/${c.slug}`]), ...DETAIL.filter((d) => DETAILS[d.f.detail!](m)).map((d) => [d.nom.toLowerCase(), `/${d.slug}`])];
  return (
    <Page selecteur initiale={taille}>
      <Ld data={productLd(m.produit, origin)} />
      <FilLd etapes={etapes} />
      <Fiche id={m.id} slug={m.slug} nom={m.nom} complet={m.complet} type={m.type} court={m.court} prix={m.prix} couleurs={m.couleurs} depart={depart} initiale={taille} port={PORT} bonnet={info(m, "Bonnet")} armature={info(m, "Armature")}
        fil={<Fil etapes={etapes} />}>
        <section className="details"><div className="large">
          <div className="details__texte"><h2>{m.nom} en détail</h2>{m.texte.map((p) => <p key={p}>{p}</p>)}{CONSEILS_FICHES[m.nom] && <><h2>Avant de choisir {m.nom}</h2><p>{CONSEILS_FICHES[m.nom]}</p></>}</div>
          <dl className="infos">
            {m.infos.filter(([l]) => !["Tailles", "Bonnet", "Armature"].includes(l)).map(([l, v]) => <div key={l}><dt>{l.replace(/^Composition/, "Matière")}</dt><dd>{v}</dd></div>)}
            <div><dt>Bonnets par dos</dt><dd>{dos.map((d) => `${d} : ${lettres(ts.filter((t) => t.slice(0, -1) === d).map((t) => t.slice(-1)))}`).join(" ; ")}{m.couleurs.length > 1 && ", toutes couleurs confondues"}</dd></div>
            <div><dt>Mesures</dt><dd>{dessous(dos[0])[0]} à {dessous(dos[dos.length - 1])[1]} cm dessous, {Math.min(...cm.map((x) => x[0]))} à {Math.max(...cm.map((x) => x[1]))} cm au plus fort. <a href="/guide-des-tailles">Mesurer</a></dd></div>
            {aussi.length > 0 && <div><dt>Aussi dans</dt><dd>{aussi.map(([n, h], i) => <span key={h}>{i ? ", " : ""}<a href={h}>{n}</a></span>)}</dd></div>}
            <div><dt>À lire</dt><dd>{guides(m).map(([h, n]) => <span key={h}><a href={h}>{n}</a>, </span>)}<a href="/livraison-retours">délais et retours</a></dd></div>
          </dl>
        </div></section>
        <div id="proches"><Proches cartes={cartes(classer(m, tout))} initiale={taille} /></div>
      </Fiche>
    </Page>
  );
}
