export const eur = (c: number) => (c % 100 ? (c / 100).toLocaleString("fr-FR", { minimumFractionDigits: 2 }) : String(c / 100)) + " €";
