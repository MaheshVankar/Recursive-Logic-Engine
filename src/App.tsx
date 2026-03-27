import React from "react";
import { useGraph } from "./hooks/useGraph";
import { NodeCard } from "./components/NodeCard";

export default function App() {
  const { graph, addChild, updateCondition, linkNode, cycles } = useGraph();

  const renderNode = (id: string): React.ReactNode => {
    const node = graph.nodes[id];

    return (
      <NodeCard
        id={id}
        condition={node.condition}
        children={node.children}
        allNodes={Object.keys(graph.nodes)}
        onAddChild={addChild}
        onChange={updateCondition}
        onLink={linkNode}
        renderChild={renderNode}
        isCycle={cycles.has(id)}
      />
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Logic Flow Mapper</h1>

      {renderNode(graph.rootId)}

      <button
        disabled={cycles.size > 0}
        className={`mt-4 px-4 py-2 text-white rounded ${
          cycles.size ? "bg-gray-400" : "bg-green-500"
        }`}
      >
        Simulate Logic
      </button>

      {cycles.size > 0 && (
        <p className="text-red-500 mt-2">
          Cycle detected. Fix before simulation.
        </p>
      )}
    </div>
  );
}