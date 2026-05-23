import { useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from "@xyflow/react";


import "@xyflow/react/dist/style.css";
import "./App.css"; 
import { SearchPanel } from "./components/SearchPanel";

function App() {
  const [query, setQuery] = useState("");
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [loading, setLoading] = useState(false);

  const generateDiagram = async () => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) throw new Error("Server error handling architecture request");
      const data = await res.json();

      const formattedNodes = (data.diagram_nodes || []).map((node) => ({
        id: node.id,
        type: "default",
        data: { label: node?.data?.label || "Node" },
        position: node.position || {
          x: Math.random() * 400 + 50,
          y: Math.random() * 400 + 50,
        },
      }));

      const formattedEdges = (data.diagram_edges || []).map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label || "",
      }));

      setNodes(formattedNodes);
      setEdges(formattedEdges);
    } catch (err) {
      console.error("Failed parsing canvas mapping:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <SearchPanel 
        query={query} 
        setQuery={setQuery} 
        onGenerate={generateDiagram} 
        loading={loading} 
      />
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <Background color="#555" gap={18} />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default App;