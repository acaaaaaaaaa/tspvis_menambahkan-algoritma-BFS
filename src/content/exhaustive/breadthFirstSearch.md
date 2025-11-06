---
type: exhaustive
order: 3
solverKey: breadthFirstSearch
friendlyName: Breadth First Search (BFS)
defaults:
  evaluatingDetailLevel: 2
  maxEvaluatingDetailLevel: 2
title: "Breadth-First Search (BFS)"
category: "exhaustive"
---

**BFS** menelusuri _state space_ TSP secara **melebar**:
1. Kembangkan semua partial tour panjang `k`,
2. Lanjut ke `k+1`, dst,
3. Saat `path` sudah mencakup semua kota, tambahkan kembali ke start -> kandidat tur.

Untuk TSP, BFS & DFS sama-sama eksponensial; BFS cenderung lebih berat memori
karena menyimpan banyak partial tour pada level yang sama.

**State**
- `path`: urutan kota
- `visitedMask`: bitmask kota yang sudah dikunjungi
- `cost`: jarak saat ini

**Biaya akhir**
