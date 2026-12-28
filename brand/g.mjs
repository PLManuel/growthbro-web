// Dibuja la G de Growthbro y genera sus archivos. Uso, desde la raíz: node brand/g.mjs
// Un trazo central suave con grosor de pluma, exportado como curvas Bézier.
import { writeFileSync } from 'node:fs';

// La panza es una elipse; el lazo y la cola son puntos por los que pasa la pluma.
const panza = Array.from({ length: 11 }, (_, i) => { const t = (-44 - i * 25.4) * Math.PI / 180; return [38 + 37 * Math.cos(t), 42.5 + 41.5 * Math.sin(t)]; });
const LAZO = {
  firma: [[68.5,68.5],[72.5,56.5],[65.5,44],[50,37.8],[34.5,41.5],[28.5,51],[36,61],[54,59.5],[84,42],[120,13]],
  icono: [[70.5,68.5],[75.5,56],[68,42],[53,36.5],[37.5,40.5],[31,50],[38.5,60],[55,57.5],[76,43.5],[98,22]],
};

function spline(v, t) { // spline cúbica natural: devuelve f(u)
  const n = v.length - 1, h = t.slice(1).map((x, i) => x - t[i]), a = Array(n + 1).fill(0), l = [1], m = [0], z = [0], c = Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) {
    a[i] = 3 * ((v[i + 1] - v[i]) / h[i] - (v[i] - v[i - 1]) / h[i - 1]);
    l[i] = 2 * (t[i + 1] - t[i - 1]) - h[i - 1] * m[i - 1]; m[i] = h[i] / l[i]; z[i] = (a[i] - h[i - 1] * z[i - 1]) / l[i];
  }
  const b = [], d = [];
  for (let i = n - 1; i >= 0; i--) { c[i] = z[i] - m[i] * c[i + 1]; b[i] = (v[i + 1] - v[i]) / h[i] - h[i] * (c[i + 1] + 2 * c[i]) / 3; d[i] = (c[i + 1] - c[i]) / (3 * h[i]); }
  return (u) => { let i = 0; while (i < n - 1 && u > t[i + 1]) i++; const s = u - t[i]; return v[i] + s * (b[i] + s * (c[i] + s * d[i])); };
}
function trazo(P) { // spline y luego suavizado gaussiano por longitud de arco: la curvatura cambia sin saltos
  const T = [0]; for (let i = 1; i < P.length; i++) T.push(T[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) ** 0.6);
  const x = spline(P.map((p) => p[0]), T), y = spline(P.map((p) => p[1]), T), D = Array.from({ length: 6001 }, (_, i) => { const u = T.at(-1) * i / 6000; return [x(u), y(u)]; });
  const L = [0]; for (let i = 1; i < D.length; i++) L.push(L[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1]));
  const M = 600, Q = []; for (let i = 0, j = 0; i <= M; i++) { const l = L.at(-1) * i / M; while (j < D.length - 2 && L[j + 1] < l) j++; const q = (l - L[j]) / (L[j + 1] - L[j]); Q.push(D[j].map((v, k) => v + q * (D[j + 1][k] - v))); }
  const sg = 5.5 / (L.at(-1) / M), R = Math.ceil(sg * 3.5), at = (i) => i < 0 ? Q[0].map((v, k) => 2 * v - Q[-i][k]) : i > M ? Q[M].map((v, k) => 2 * v - Q[2 * M - i][k]) : Q[i];
  const S = Q.map((_, i) => { let w = 0, r = [0, 0]; for (let k = -R; k <= R; k++) { const g = Math.exp(-(k * k) / (2 * sg * sg)), p = at(i + k); w += g; r = [r[0] + g * p[0], r[1] + g * p[1]]; } return r.map((v) => v / w); });
  const t = S.map((_, i) => i); return { X: spline(S.map((p) => p[0]), t), Y: spline(S.map((p) => p[1]), t), END: M };
}
const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

export function g({ forma, max, min, tip, tail, lazo = 1 }) {
  const { X, Y, END } = trazo([...panza, ...LAZO[forma]]);
  const NIB = (-25 * Math.PI) / 180, e = END * 1e-4;
  const edge = (u, side) => {
    const a = Math.max(0, u - e), b = Math.min(END, u + e), th = Math.atan2(Y(b) - Y(a), X(b) - X(a)), q = u / END;
    let w = min + (max - min) * Math.sin(th - NIB) ** 2;
    w *= 1 - (1 - lazo) * Math.exp(-(((q - 0.745) / 0.085) ** 2)); // el lazo pide menos tinta
    w *= tip + (1 - tip) * ease(q / 0.14);
    w = w * (1 - ease((q - 0.72) / 0.28)) + tail * ease((q - 0.72) / 0.28);
    return [X(u) - side * Math.sin(th) * w / 2, Y(u) + side * Math.cos(th) * w / 2];
  };
  const N = 40, du = END / N, f = (n) => n.toFixed(2).replace(/\.?0+$/, '');
  const run = (side, back) => {
    let s = '';
    for (let i = 0; i < N; i++) {
      const u0 = back ? END - i * du : i * du, u1 = back ? u0 - du : u0 + du, k = u1 - u0, h = k * 1e-3;
      const at = (u) => edge(Math.min(END, Math.max(0, u)), side), p0 = at(u0), p1 = at(u1), q0 = at(u0 + h), q1 = at(u1 - h);
      const c = (a, b) => a.map((x, j) => x + (b[j] - x) / h * k / 3);
      s += 'C' + [...c(p0, q0), ...c(p1, q1), ...p1].map(f).join(' ');
    }
    return s;
  };
  const s = edge(0, 1), t2 = edge(END, -1), r = (w) => f(w / 2);
  const w0 = Math.hypot(edge(0, 1)[0] - edge(0, -1)[0], edge(0, 1)[1] - edge(0, -1)[1]);
  return `M${s.map(f).join(' ')}${run(1, false)}A${r(tail)} ${r(tail)} 0 0 0 ${t2.map(f).join(' ')}${run(-1, true)}A${r(w0)} ${r(w0)} 0 0 0 ${s.map(f).join(' ')}Z`;
}
export const PESOS = { firma: { forma: 'firma', max: 8.6, min: 3, tip: 0.85, tail: 1.8, lazo: 0.85 }, icono: { forma: 'icono', max: 12, min: 6.6, tip: 0.95, tail: 6.4, lazo: 0.66 } };


// Cajas ajustadas al dibujo, con aire para que ningún borde se corte.
export const CAJAS = { firma: '-4 -3 128 91', icono: '-7 -4 112 96' };
const svg = (forma, attrs, style = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${CAJAS[forma]}">${style}<path ${attrs} d="${g(PESOS[forma])}"/></svg>\n`;
for (const forma of ['firma', 'icono']) {
  writeFileSync(`brand/${forma}.svg`, svg(forma, 'fill="#051C2C"'));
  writeFileSync(`brand/${forma}-blanco.svg`, svg(forma, 'fill="#FFFFFF"'));
}
// Sin fondo: en pestañas oscuras la G pasa a blanco.
writeFileSync('public/favicon.svg', svg('icono', 'class="g"', '<style>.g{fill:#051C2C}@media(prefers-color-scheme:dark){.g{fill:#FFFFFF}}</style>').replace(CAJAS.icono, '-7 -12 112 112'));
