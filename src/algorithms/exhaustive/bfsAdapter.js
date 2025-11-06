import { bfsTsp } from './bfs';

// Contoh adapter: project biasanya punya array "cities" dan util jarak.
// Supaya aman, kita bikin fallback distance kalau belum tahu util aslinya.
function euclidean(p, q) {
  // dukung {x,y} atau {lat, lon} (ambil yang ada di project)
  const x1 = p.x ?? p.lon ?? p.lng ?? p[0];
  const y1 = p.y ?? p.lat ?? p[1];
  const x2 = q.x ?? q.lon ?? q.lng ?? q[0];
  const y2 = q.y ?? q.lat ?? q[1];
  const dx = x1 - x2;
  const dy = y1 - y2;
  return Math.hypot(dx, dy);
}

export function runBfs({ points, distanceFn, onStep }) {
  const pts = points || [];
  const dist = distanceFn || ((i, j) => euclidean(pts[i], pts[j]));
  return bfsTsp(pts, dist, onStep);
}
