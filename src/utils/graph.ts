import type { GraphState, NodeId } from "../types";

export function detectCycle(graph: GraphState): Set<NodeId> {
  const visited = new Set<NodeId>();
  const stack = new Set<NodeId>();
  const cycleNodes = new Set<NodeId>();

  function dfs(nodeId: NodeId) {
    if (stack.has(nodeId)) {
      cycleNodes.add(nodeId);
      return;
    }

    if (visited.has(nodeId)) return;

    visited.add(nodeId);
    stack.add(nodeId);

    const node = graph.nodes[nodeId];
    if (!node) return;

    const neighbors = [...node.children];
    if (node.linkedTo) neighbors.push(node.linkedTo);

    for (const neighbor of neighbors) {
      dfs(neighbor);
    }

    stack.delete(nodeId);
  }

  dfs(graph.rootId);
  return cycleNodes;
}