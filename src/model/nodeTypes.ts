import type { Node, Edge } from '@xyflow/react';

export interface NodeData extends Record < string, any > {
    label?: string;
    type?: "question" | "answer";
    properties?: Record<string, string>;
    onChangeLabel?: (id: string, label: string) => void;
    onAddChild?: (id: string) => void;
    onOpenProperties?: (id: string) => void;
    onChangeProperties?: (id: string, properties: Record<string, string>) => void;
    collapsed?: boolean;

}
export type CustomNode = Node<NodeData>;
export type CustomEdge = Edge;


