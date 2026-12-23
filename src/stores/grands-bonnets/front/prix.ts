/** « 74,90 € », toujours avec les centimes. */
export const eur = (c: number) => (c / 100).toFixed(2).replace(".", ",") + " €";
