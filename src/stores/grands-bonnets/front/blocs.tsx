import type { ReactNode } from "react";
import type { CarteM } from "./catalog";
import { eur } from "./prix";
import { ecrire, va, type Taille } from "./tailles";

/* Blocs partagés entre serveur et navigateur (aucun accès à la base ici). */
export const IMG = "/stores/grands-bonnets/img/";
const petite = (src: string) => src.replace(/\.webp$/, "-s.webp");
const jeu = (src: string) => `${petite(src)} 480w, ${src} 900w`;
const TAILLES_IMG = "(max-width:760px) 46vw, (max-width:900px) 31vw, 330px";

/** Rang de la première couleur qui existe dans la taille et la famille demandées, ou -1. */
export const rang = (m: CarteM, t: Taille, couleur?: string | null) => m.c.findIndex((c) => (!couleur || c.g === couleur) && va(c.t, t.d, t.b));
const suite = (l: (string | number)[]) => (l.length > 1 ? `${l[0]} à ${l[l.length - 1]}` : String(l[0]));

/** Carte produit de la maquette : la photo et le texte suivent la taille choisie. */
export function Carte({ m, i, t, tot }: { m: CarteM; i: number; t: Taille; tot?: boolean }) {
  const c = m.c[i], toutes = m.c.flatMap((x) => x.t);
  const texte = t.d && t.b ? <><b>{ecrire(t)}</b> disponible</>
    : t.d ? <><b>{t.d}</b> en {[...new Set(toutes.filter((x) => x.slice(0, -1) === t.d).map((x) => x.slice(-1)))].sort().join(", ")}</>
    : t.b ? <><b>{t.b}</b> en {suite([...new Set(toutes.filter((x) => x.endsWith(t.b!)).map((x) => +x.slice(0, -1)))].sort((x, y) => x - y))}</> : m.r;
  return (
    <li className="carte">
      <a href={`/produit/${m.s}${i ? `?couleur=${c.k}` : ""}`}>
        <figure>
          <img src={petite(c.i[0])} srcSet={jeu(c.i[0])} sizes={TAILLES_IMG} alt={`${m.n}, ${m.ty.toLowerCase()}, ${c.n.toLowerCase()}`} width={720} height={900} loading={tot ? "eager" : "lazy"} />
          {c.i[1] && <img className="v2" src={petite(c.i[1])} srcSet={jeu(c.i[1])} sizes={TAILLES_IMG} alt={`${m.n}, ${c.n.toLowerCase()}, vue de dos`} width={720} height={900} loading="lazy" />}
        </figure>
        <div className="h"><h3>{m.n}</h3><p className="prix">{eur(m.p)}</p></div>
        <p className="ty">{m.ty}</p>
        <div className="ta"><span className="tl">{texte}</span><span className="pastilles">{m.c.filter((x) => va(x.t, t.d, t.b)).map((x) => <i key={x.k} style={{ background: x.h }} title={x.n} />)}</span></div>
      </a>
    </li>
  );
}

/** « soutien-gorge » ne se coupe jamais au trait d'union dans un titre. */
export const Insecable = ({ t }: { t: string }) => <>{t.split(/(soutiens?-gorge)/i).map((x, i) => (i % 2 ? <span key={i} className="nc">{x}</span> : x))}</>;
export type Etape = [nom: string, chemin: string];
/** Fil d'Ariane visible (les mêmes étapes sont dans FilLd). La dernière étape est la page affichée. */
export const Fil = ({ etapes }: { etapes: Etape[] }) => <div className="fil" role="navigation" aria-label="Fil d’Ariane"><a href="/">Accueil</a>{etapes.map(([n, h], i) => (i === etapes.length - 1 ? <span key={h} aria-current="page">{n}</span> : <a key={h} href={h}>{n}</a>))}</div>;
export const Entete = ({ titre, texte, fil, children }: { titre: string; texte?: ReactNode; fil?: Etape[]; children?: ReactNode }) => <div className="entete large">{fil && <Fil etapes={fil} />}<h1><Insecable t={titre} /></h1>{texte && <p>{texte}</p>}{children}</div>;
export const Ld = ({ data }: { data: unknown }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
