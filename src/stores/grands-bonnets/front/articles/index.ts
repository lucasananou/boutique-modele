import type { Article } from "./types";
import { armature } from "./armature";
import { baille } from "./baille";
import { conversion } from "./conversion";
import { moule } from "./moule";
import { remonte } from "./remonte";

export type { Article };
export const ARTICLES: Article[] = [conversion, remonte, baille, armature, moule];
