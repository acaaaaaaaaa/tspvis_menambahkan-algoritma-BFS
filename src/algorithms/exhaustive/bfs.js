// BFS for TSP — breadth-first over partial tours
// API dibuat sederhana agar mudah dihubungkan ke UI.
// - points: array of { lat, lon } atau { x, y } (pakai yang ada di project)
// - distanceFn(i, j): function mengembalikan jarak antar index kota
// - onStep(evt): callback opsional untuk visualisasi progres (evt: {type, path, cost})
// Return: { path: number[], cost: number }  path termasuk kembali ke start

export function bfsTsp(points, distanceFn, onStep) {
  const n = points.length;
  if (n === 0) return { path: [], cost: 0 };
  const start = 0; // konvensi: mulai dari node 0

  const allVisitedMask = (1 << n) - 1;

  // Node queue item
  // path: array index kota yang dikunjungi berurutan
  // visitedMask: bitmask kota yang sudah dikunjungi
  // cost: total jarak sementara
  const q = [];
  q.push({ path: [start], visitedMask: 1 << start, cost: 0 });

  let best = { path: null, cost: Infinity };

  const notify = (evt) => {
    try { onStep && onStep(evt); } catch (_) { /* ignore UI callback errors */ }
  };

  while (q.length > 0) {
    const node = q.shift();
    const { path, visitedMask, cost } = node;

    notify({ type: 'expand', path, cost });

    // Kalau semua kota sudah dikunjungi, tutup tur balik ke start
    if (path.length === n) {
      const finalCost = cost + distanceFn(path[path.length - 1], start);
      if (finalCost < best.cost) {
        best = { path: [...path, start], cost: finalCost };
      }
      notify({ type: 'completeCand', path: [...path, start], cost: finalCost });
      continue;
    }

    // Kembangkan ke semua kota yang belum dikunjungi (lebar dulu)
    for (let next = 0; next < n; next++) {
      if (visitedMask & (1 << next)) continue; // sudah dikunjungi
      const prev = path[path.length - 1];
      const nextCost = cost + distanceFn(prev, next);
      q.push({
        path: [...path, next],
        visitedMask: visitedMask | (1 << next),
        cost: nextCost
      });
    }
  }

  // Best mungkin tetap Infinity kalau n==0; otherwise ada hasil
  notify({ type: 'done', bestPath: best.path, bestCost: best.cost });
  return best;
}
