import { useState } from "react";

import {
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from "@xyflow/react";

import "./App.css";


import type {
  ArchitectureResponse,
} from "./types/diagram";
import { generateArchitecture } from "./services/diagramService";
import { SearchPanel } from "./components/searchPanel/SearchPanel";
import { Diagram } from "./components/Diagram/diagram";
import { SidePanel } from "./components/SidePanel/SidePanel";
import { mapEdges, mapNodes } from "./services/diagramMapper";

function App() {
  const [query, setQuery] = useState("");

  const [nodes, setNodes, onNodesChange] =
    useNodesState<Node>([]);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState<Edge>([]);

  const [loading, setLoading] = useState(false);
  const [showPanel, setShowPanel] = useState(true);

  const [data, setData] =
    useState<ArchitectureResponse | null>(
      null
    );

  const generateDiagram = async () => {
    if (!query.trim()) return;

    setLoading(true);

    try {
      const result = await generateArchitecture(query);

      setData(result);

      setNodes(
        mapNodes(result.diagram_nodes || [])
      );

      setEdges(
        mapEdges(result.diagram_edges || [])
      );
    } catch (error) {
      console.error(
        "Failed to generate diagram",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
  
      {/* HEADER */}
      <div className="top-bar">
        <SearchPanel
          query={query}
          setQuery={setQuery}
          onGenerate={generateDiagram}
          loading={loading}
        />
  
        <button
          className="toggle-btn"
          onClick={() => setShowPanel(!showPanel)}
        >
          {showPanel ? "Hide →" : "Show →"}
        </button>
      </div>
  
      {/* TITLE */}
      {data?.title && (
        <h2 className="title">{data.title}</h2>
      )}
  
      {/* MAIN */}
      <div className="main-layout">
  
        <div className={`diagram-container ${showPanel ? "" : "full"}`}>
          <Diagram
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
          />
        </div>
  
        {showPanel && (
          <div className="side-panel">
            <SidePanel data={data} />
          </div>
        )}
  
      </div>
    </div>
  );
}

export default App;