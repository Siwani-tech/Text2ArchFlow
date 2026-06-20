import {
    ReactFlow,
    Background,
    Controls,
    type Node,
    type Edge,
    type OnNodesChange,
    type OnEdgesChange,
  } from "@xyflow/react";
  
  import "@xyflow/react/dist/style.css";
  
  interface DiagramProps {
    nodes: Node[];
    edges: Edge[];
    onNodesChange: OnNodesChange<Node>;
    onEdgesChange: OnEdgesChange<Edge>;
    // isPanelOpen: boolean;
  }
  
  export function Diagram({
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    // isPanelOpen,
  }: DiagramProps) {
    return (
      <ReactFlow
        style={{
          height: "100%",
          transition: "all 0.3s ease",
        }}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <Background color="#334155" gap={20} />
        <Controls />
      </ReactFlow>
    );
  }