export type NodeId = string;

export interface LogicNode {
  id: NodeId;
  condition: string;
  children: NodeId[];
  linkedTo?: NodeId;
}

export interface GraphState {
  nodes: Record<NodeId, LogicNode>;
  rootId: NodeId;
}