// tiempo exacto de una frase dentro de la voz: T("bajó del monte") -> segundo en que empieza
type W = { w: string; s: number; e: number };
const n = (t: string) => t.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, "");
export const when = (w: W[]) => { const N = w.map((q) => n(q.w)); return (f: string, k = 1, end = false) => { const q = f.split(" ").map(n); let c = 0; for (let i = 0; i <= N.length - q.length; i++) if (q.every((z, j) => N[i + j] === z) && ++c === k) return end ? w[i + q.length - 1].e : w[i].s; throw new Error("no está en la voz: " + f); }; };
