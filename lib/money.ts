export type QuoteItem = { description: string; quantity: number; price: number };

/** Reads "description | quantity | unit price" lines. Prices are kept in cents, so totals are exact. */
export function parseItems(text: string): QuoteItem[] {
  return text.split("\n").map((l) => l.trim()).filter(Boolean).map((l, i) => {
    const parts = l.split("|").map((p) => p.trim());
    const number = (v = "") => Number(v.replace(/^R/i, "").replace(/[\s,]/g, ""));
    const [quantity, rand] = [number(parts[1]), number(parts[2])];
    if (parts.length !== 3 || !parts[0] || !(quantity > 0) || !(rand >= 0) || quantity > 1e6 || rand > 1e9)
      throw new Error(`Line ${i + 1} should look like: Paving blocks | 40 | 285.50`);
    return { description: parts[0].slice(0, 300), quantity, price: Math.round(rand * 100) };
  });
}
export const lineTotal = (i: QuoteItem) => Math.round(i.quantity * i.price);
export const quoteTotal = (items: QuoteItem[]) => items.reduce((sum, i) => sum + lineTotal(i), 0);
export const formatItems = (items: QuoteItem[]) => items.map((i) => `${i.description} | ${i.quantity} | ${(i.price / 100).toFixed(2)}`).join("\n");
export const rand = (cents: number) => `R${(cents / 100).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, " ")}`;
