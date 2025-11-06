/* eslint-disable no-restricted-globals */
import makeSolver from "../makeSolver";
import { distance } from "../cost";
import {
  EVALUATING_PATH_COLOR,
  EVALUATING_SEGMENT_COLOR
} from "../../constants";

const breadthFirstSearch = async points => {
  if (!points || points.length === 0) {
    self.setBestPath([], 0);
    return;
  }

  const start = points[0];
  const initialRemaining = points.slice(1);

  const queue = [
    {
      path: [start],
      remaining: initialRemaining,
      cost: 0
    }
  ];

  let bestCost = Infinity;
  let bestPath = null;
  while (queue.length) {
    const { path, remaining, cost } = queue.shift();

    self.setEvaluatingPaths(
      () => ({
        paths: [
          {
            path: [...path],
            color: EVALUATING_SEGMENT_COLOR
          }
        ],
        cost
      }),
      1
    );
    await self.sleep();

    if (remaining.length === 0) {
      const completePath = [...path, start];
      const finalCost = cost + distance(path[path.length - 1], start);

      self.setEvaluatingPaths(
        () => ({
          paths: [
            {
              path: completePath,
              color: EVALUATING_PATH_COLOR
            }
          ],
          cost: finalCost
        }),
        1
      );
      await self.sleep();

      if (finalCost < bestCost) {
        bestCost = finalCost;
        bestPath = completePath;
        self.setBestPath(bestPath, bestCost);
      }
      continue;
    }

    remaining.forEach((nextPoint, idx) => {
      const prevPoint = path[path.length - 1];
      const nextCost = cost + distance(prevPoint, nextPoint);

      const nextRemaining = [
        ...remaining.slice(0, idx),
        ...remaining.slice(idx + 1)
      ];

      queue.push({
        path: [...path, nextPoint],
        remaining: nextRemaining,
        cost: nextCost
      });
    });
  }

  if (bestPath) {
    self.setBestPath(bestPath, bestCost);
  }
};

makeSolver(breadthFirstSearch);