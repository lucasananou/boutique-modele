import type { ReactNode } from "react";
import type { CarteRobe } from "./catalog";

/* Blocs partagés entre serveur et navigateur (aucun accès à la base ici). */
export const IMG = "/stores/bal-de-promo/img/";
const s = (src: string) => src.replace(/\.webp$/, "-s.webp");

/** Rond de couleur en SVG : pas de style en ligne (politique de sécurité du serveur). */
export const Rond = ({ hex }: { hex?: string }) => <svg className="rond" viewBox="0 0 10 10" aria-hidden="true"><path fill={hex} d="M0 0h10v10H0z" /></svg>;

/** Carte produit de la maquette. `coloris` : nom de la teinte à montrer (la première sinon). */
export function Carte({ r, coloris, tot }: { r: CarteRobe; coloris?: string; tot?: boolean }) {
  const c = r.couleurs.find((x) => x.nom === coloris) ?? r.couleurs[0];
  const vus = [c, ...r.couleurs.filter((x) => x !== c)];
  const im = (src: string, alt: string, dos?: boolean) => <img className={dos ? "dos" : undefined} src={src} srcSet={`${s(src)} 480w, ${src} 900w`} sizes="(max-width:760px) 50vw, 25vw" alt={alt} width={900} height={1350} loading={tot && !dos ? "eager" : "lazy"} />;
  return (
    <li className="robe">
      <a href={`/produit/${r.slug}${c === r.couleurs[0] ? "" : `?couleur=${encodeURIComponent(c.nom)}`}`}>
        <figure>{im(c.img, `${r.nom}, ${r.type.toLowerCase()}, ${c.nom.toLowerCase()}`)}{c.dos && im(c.dos, "", true)}</figure>
        <h3>{r.nom}</h3><p className="type">{r.type}</p><p className="prix">{r.prix / 100} €</p>
      </a>
      <ul className="teintes" aria-label="Couleurs">{vus.slice(0, 5).map((x) => <li key={x.nom}><Rond hex={x.hex} /><span>{x.nom}</span></li>)}{vus.length > 5 && <li className="plus">+{vus.length - 5}</li>}</ul>
    </li>
  );
}

/** Bandeau noir de titre, commun à toutes les pages sauf l'accueil et les fiches. */
export const Bandeau = ({ titre, texte, children }: { titre: string; texte?: ReactNode; children?: ReactNode }) => <div className="bandeau"><h1>{titre}</h1>{texte && <p>{texte}</p>}{children}</div>;
export const Ld = ({ data }: { data: unknown }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
