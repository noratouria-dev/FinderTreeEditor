
import dagre from 'dagre';
import { type CustomNode, type CustomEdge } from '../model/nodeTypes';

const nodeWidth = 200;  
const nodeHeight = 100;

export const autoLayout = (nodes: CustomNode[], edges: CustomEdge[]): CustomNode[] => {
    
    const g = new dagre.graphlib.Graph();

    g.setGraph({ rankdir: 'LR', nodesep: 50, ranksep: 120 });

    g.setDefaultEdgeLabel(() => ({}));

    nodes.forEach((node) => {
        g.setNode(node.id, { width: nodeWidth, height: nodeHeight });
    });

    edges.forEach((edge) => {
        g.setEdge(edge.source, edge.target);
    });

    dagre.layout(g);

    return nodes.map((node) => {
        const nodeWithPosition = g.node(node.id);
        return {
            ...node,
            position: {
                x: nodeWithPosition.x - nodeWidth / 2,
                y: nodeWithPosition.y - nodeHeight / 2,
            },
        };
    });
};