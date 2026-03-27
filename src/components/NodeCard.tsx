import React from "react";
import type { NodeId } from "../types";

interface Props {
  id: NodeId;
  condition: string;
  children: NodeId[];
  allNodes: NodeId[];
  onAddChild: (id: NodeId) => void;
  onChange: (id: NodeId, val: string) => void;
  onLink: (from: NodeId, to: NodeId) => void;
  renderChild: (id: NodeId) => React.ReactNode;
  isCycle: boolean;
}

export const NodeCard: React.FC<Props> = ({
  id,
  condition,
  children,
  allNodes,
  onAddChild,
  onChange,
  onLink,
  renderChild,
  isCycle
}) => {
  return (
    <div className={`border p-4 rounded mb-3 ${isCycle ? "border-red-500" : "border-gray-300"}`}>
      <input
        value={condition}
        onChange={(e) => onChange(id, e.target.value)}
        placeholder="Condition"
        className="border p-1 w-full mb-2"
      />

      <div className="flex gap-2 mb-2">
        <button
          onClick={() => onAddChild(id)}
          className="bg-blue-500 text-white px-2 py-1 rounded"
        >
          Add Child
        </button>

        <select
          onChange={(e) => onLink(id, e.target.value)}
          className="border p-1"
        >
          <option value="">Link Node</option>
          {allNodes.filter(n => n !== id).map(n => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className="ml-4">
        {children.map(child => (
          <div key={child}>{renderChild(child)}</div>
        ))}
      </div>
    </div>
  );
};