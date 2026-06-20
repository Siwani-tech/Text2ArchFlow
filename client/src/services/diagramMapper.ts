import type {
    BackendNode,
    BackendEdge,
  } from "../types/diagram";
  
  import {
    NODE_STYLE,
    EDGE_STYLE,
    LABEL_STYLE,
  } from "../constants/diagramStyles";
  
  export const mapNodes = (nodes: BackendNode[]) => {
    return nodes.map((node) => ({
      id: node.id,
      type: "default",
      data: {
        label: node.data?.label || "Node",
      },
      position: node.position || {
        x: Math.random() * 400,
        y: Math.random() * 400,
      },
      style: NODE_STYLE,
    }));
  };
  
  export const mapEdges = (edges: BackendEdge[]) => {
    return edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label || "",
      style: EDGE_STYLE,
      labelStyle: LABEL_STYLE,
    }));
  };