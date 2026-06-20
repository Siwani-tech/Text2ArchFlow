export interface BackendNode {
    id: string;
  
    data?: {
      label?: string;
    };
  
    position?: {
      x: number;
      y: number;
    };
  }
  
  export interface BackendEdge {
    id: string;
    source: string;
    target: string;
    label?: string;
  }
  
  export interface ArchitectureResponse {
    title: string;
  
    components?: string[];
    databases?: string[];
    caching?: string[];
    kafka_topics?: string[];
    scaling_bottlenecks?: string[];

    traffic_estimation?: string[];
    scaling_strategy?: string[];
  
    diagram_nodes?: {
      id: string;
      data: { label: string };
      position: { x: number; y: number };
    }[];
  
    diagram_edges?: {
      id: string;
      source: string;
      target: string;
      label?: string;
    }[];
  }