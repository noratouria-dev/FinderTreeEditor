import type { CustomNode, CustomEdge, } from '../model/nodeTypes';

export const initialNodes: CustomNode[] = [
    {
        id: "q-1",
        type: "questionNode",
        position: { x: 0, y: 0 },
        data: {
            label: "",
            type: "question",
        },
    },

];
export const initialEdges: CustomEdge[] = []; 