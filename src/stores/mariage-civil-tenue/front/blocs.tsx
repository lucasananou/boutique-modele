import type { ReactNode } from "react";
import type { CarteTenue } from "./catalog";
import { RAYONS, TOUTES } from "./contenus";

/* Blocs partagés entre serveur et navigateur (aucun accès à la base ici). */
export const IMG = "/stores/mariage-civil-tenue/img/";
export const petite = (src: string) => src.replace(/\.webp$/, "-s.webp");
const min = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** « Veste vendue seule » → « veste seule » (mention courte des cartes et du panier). */
export const courtSeul = (s: string) => min(s).replace(/ vendue? /, " ");

/** Carte produit de la maquette. */
export function Carte({ t, tot, large }: { t: CarteTenue; tot?: boolean; large?: boolean }) {
  const im = (src: string, alt: string, dos?: boolean) => <img className={dos ? "dos" : undefined} src={src} srcSet={`${petite(src)} 480w, ${src} 900w`} sizes={`(max-width:760px) 50vw, ${large ? 28 : 25}vw`} alt={alt} width={900} height={1350} loading={tot && !dos ? "eager" : "lazy"} />;
  const T = t.tailles;
  return (
    <li className="tenue">
      <a href={`/produit/${t.slug}`}>
        <figure>{im(t.img, `${t.nom}, ${min(t.type)}, ${min(t.couleur)}`)}{t.dos && im(t.dos, `${t.nom}, ${min(t.couleur)}, autre vue`, true)}</figure>
        <div className="t">
          <h3>{t.nom}</h3><p className="prix">{t.prix / 100} €</p>
          <p className="type">{t.type}{t.seul && ` (${courtSeul(t.seul)})`}</p>
          <p className="tl">{t.couleur}, {T.length > 1 ? `${T[0]} à ${T[T.length - 1]}` : T[0]}</p>
        </div>
      </a>
    </li>
  );
}

/** Titre de page et ligne des rayons, comme la section « Nos tenues » de l'accueil. */
export type Etape = [nom: string, chemin: string];
/** Fil d'Ariane visible (les mêmes étapes sont dans FilLd). La dernière étape est la page affichée. */
export const Fil = ({ etapes }: { etapes: Etape[] }) => <div className="fil" role="navigation" aria-label="Fil d’Ariane"><a href="/">Accueil</a>{etapes.map(([n, h], i) => (i === etapes.length - 1 ? <span key={h} aria-current="page">{n}</span> : <a key={h} href={h}>{n}</a>))}</div>;
export const Tetiere = ({ titre, texte, fil, children }: { titre: string; texte?: ReactNode; fil?: Etape[]; children?: ReactNode }) => <div className="tetiere">{fil && <Fil etapes={fil} />}<h1>{titre}</h1>{texte && <p>{texte}</p>}{children}</div>;
export const LigneRayons = ({ nb, total, actif }: { nb: Record<string, number>; total: number; actif: string }) => (
  <ul className="rayons">{[TOUTES, ...RAYONS].map((r) => <li key={r.slug}><a href={`/${r.slug}`} aria-current={r.slug === actif ? "page" : undefined}>{r.nom}<span>{r === TOUTES ? total : nb[r.slug] ?? 0}</span></a></li>)}</ul>
);
export const Ld = ({ data }: { data: unknown }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
