import { useState } from "react";
import type { GraphState, NodeId } from "../types";
import { detectCycle } from "../utils/graph";
import { v4 as uuid } from "uuid";

export function useGraph() {
  const [graph, setGraph] = useState<GraphState>(() => {
    const rootId = uuid();
    return {
      rootId,
      nodes: {
        [rootId]: {
          id: rootId,
          condition: "Root",
          children: []
        }
      }
    };
  });

  const [cycles, setCycles] = useState<Set<NodeId>>(new Set());

  const updateGraph = (newGraph: GraphState) => {
    setGraph(newGraph);
    setCycles(detectCycle(newGraph));
  };

  const addChild = (parentId: NodeId) => {
    const id = uuid();

    const newGraph = {
      ...graph,
      nodes: {
        ...graph.nodes,
        [id]: { id, condition: "", children: [] },
        [parentId]: {
          ...graph.nodes[parentId],
          children: [...graph.nodes[parentId].children, id]
        }
      }
    };

    updateGraph(newGraph);
  };

  const updateCondition = (id: NodeId, condition: string) => {
    const newGraph = {
      ...graph,
      nodes: {
        ...graph.nodes,
        [id]: { ...graph.nodes[id], condition }
      }
    };

    updateGraph(newGraph);
  };

  const linkNode = (from: NodeId, to: NodeId) => {
    const newGraph = {
      ...graph,
      nodes: {
        ...graph.nodes,
        [from]: {
          ...graph.nodes[from],
          linkedTo: to
        }
      }
    };

    updateGraph(newGraph);
  };

  return {
    graph,
    addChild,
    updateCondition,
    linkNode,
    cycles
  };
}