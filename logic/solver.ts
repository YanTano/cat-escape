import { CellType, LevelData, Point } from '../types';

export interface HintResult {
  point: Point;
  type: 'move' | 'backtrack';
  message: string;
}

const isObstacle = (cell: CellType) => {
  return [CellType.COUCH, CellType.PLANT, CellType.BOX, CellType.WATER].includes(cell);
};

export const getHint = (level: LevelData, currentPath: Point[]): HintResult | null => {
  if (!level || !currentPath || currentPath.length === 0) return null;

  const { width, height, grid, targetCount } = level;

  // Find saucer point
  let saucerPoint: Point | null = null;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (grid[y][x] === CellType.SAUCER) {
        saucerPoint = { x, y };
        break;
      }
    }
  }

  if (!saucerPoint) return null;

  // Check if level is already complete
  if (currentPath.length >= targetCount) return null;

  const getNeighbors = (p: Point, visited: Set<string>): Point[] => {
    const candidates = [
      { x: p.x + 1, y: p.y },
      { x: p.x - 1, y: p.y },
      { x: p.x, y: p.y + 1 },
      { x: p.x, y: p.y - 1 },
    ];

    return candidates.filter(
      n =>
        n.x >= 0 &&
        n.x < width &&
        n.y >= 0 &&
        n.y < height &&
        !isObstacle(grid[n.y][n.x]) &&
        !visited.has(`${n.x},${n.y}`)
    );
  };

  // Fast DFS solver from a given path
  const solveFrom = (path: Point[]): Point[] | null => {
    const remaining = targetCount - path.length;
    const head = path[path.length - 1];

    if (remaining === 0) {
      if (head.x === saucerPoint!.x && head.y === saucerPoint!.y) {
        return path;
      }
      return null;
    }

    // Can't step on saucer before the final cell
    if (head.x === saucerPoint!.x && head.y === saucerPoint!.y) {
      return null;
    }

    const visited = new Set<string>(path.map(p => `${p.x},${p.y}`));

    // Pruning 1: Reachability check (BFS to check saucer reachability & count unvisited cells)
    const queue: Point[] = [head];
    const reachable = new Set<string>();
    let saucerReachable = false;

    while (queue.length > 0) {
      const curr = queue.shift()!;
      const neighbors = getNeighbors(curr, visited);
      for (const n of neighbors) {
        const key = `${n.x},${n.y}`;
        if (!reachable.has(key)) {
          reachable.add(key);
          if (n.x === saucerPoint!.x && n.y === saucerPoint!.y) {
            saucerReachable = true;
          }
          queue.push(n);
        }
      }
    }

    if (!saucerReachable) return null;
    if (reachable.size < remaining) return null;

    // Recursive DFS search
    const dfs = (currPath: Point[], currentVisited: Set<string>): Point[] | null => {
      const rem = targetCount - currPath.length;
      const currHead = currPath[currPath.length - 1];

      if (rem === 0) {
        if (currHead.x === saucerPoint!.x && currHead.y === saucerPoint!.y) {
          return currPath;
        }
        return null;
      }

      if (currHead.x === saucerPoint!.x && currHead.y === saucerPoint!.y) {
        return null;
      }

      const neighbors = getNeighbors(currHead, currentVisited);

      // Warnsdorff heuristic: sort neighbors by degree
      neighbors.sort((a, b) => {
        const degA = getNeighbors(a, currentVisited).length;
        const degB = getNeighbors(b, currentVisited).length;
        return degA - degB;
      });

      for (const next of neighbors) {
        const key = `${next.x},${next.y}`;
        currentVisited.add(key);
        currPath.push(next);

        const result = dfs(currPath, currentVisited);
        if (result) return result;

        currPath.pop();
        currentVisited.delete(key);
      }

      return null;
    };

    const initialVisited = new Set<string>(visited);
    return dfs([...path], initialVisited);
  };

  // Try current path
  const solution = solveFrom(currentPath);
  if (solution && solution.length > currentPath.length) {
    const nextPoint = solution[currentPath.length];
    return {
      point: nextPoint,
      type: 'move',
      message: 'Move here!',
    };
  }

  // If no solution exists from currentPath, find how far back we need to backtrack
  for (let i = currentPath.length - 1; i >= 1; i--) {
    const subPath = currentPath.slice(0, i);
    const subSolution = solveFrom(subPath);
    if (subSolution) {
      const backtrackTarget = currentPath[currentPath.length - 2];
      return {
        point: backtrackTarget || currentPath[0],
        type: 'backtrack',
        message: 'Backtrack!',
      };
    }
  }

  return null;
};
