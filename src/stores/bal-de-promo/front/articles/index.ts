import type { Article } from "./types";
import { chaussures } from "./chaussures";
import { college } from "./college";
import { bustier } from "./bustier";
import { defroisser } from "./defroisser";
import { quand } from "./quand";

export type { Article };
export const ARTICLES: Article[] = [quand, college, chaussures, bustier, defroisser];
