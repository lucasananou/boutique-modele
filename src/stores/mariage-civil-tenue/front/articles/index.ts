import type { Article } from "./types";
import { cinquante } from "./cinquante";
import { dessous } from "./dessous";
import { duree } from "./duree";
import { pantalon } from "./pantalon";
import { teintes } from "./teintes";

export type { Article };
export const ARTICLES: Article[] = [duree, pantalon, teintes, cinquante, dessous];
