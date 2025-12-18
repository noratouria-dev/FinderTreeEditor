import { type CustomNode, type CustomEdge, } from "../model/nodeTypes";

type NodeKind = "question" | "answer";

interface FinderJsonNode {
    text: string;
    children?: FinderJsonNode[];
    [key: string]: unknown;
}

let idCounter = 1;

function makeNodeId(kind: NodeKind): string {
    const prefix = kind === "question" ? "q" : "a";
    return `${prefix}-${idCounter++}`;
}

export function jsonToFlowElements(
    jsonTree: FinderJsonNode,
    parentId: string | null = null,
    parentKind: NodeKind | null = null
): { nodes: CustomNode[]; edges: CustomEdge[] } {
    const nodes: CustomNode[] = [];
    const edges: CustomEdge[] = [];

   const { text, children, ...rest } = jsonTree;

   const properties: Record<string, string> = {};
    for (const [key, value] of Object.entries(rest)) {
        if (typeof value === "string") {
            properties[key] = value;
        }
    }

    const kind: NodeKind =
        parentKind === null
            ? "question"
            : parentKind === "question"
                ? "answer"
                : "question";

    const id = makeNodeId(kind);

    const reactFlowType = kind === "question" ? "questionNode" : "answerNode";

    nodes.push({
        id,
        type: reactFlowType,
        position: { x: 0, y: 0 },  
        data: {
            label: text ?? "",
            properties,  
            type: kind,   
        },
        origin: [0.5, 0.5],
    });

    if (parentId) {
        edges.push({
            id: `e${parentId}-${id}`,
            source: parentId,
            target: id,
        });
    }

    if (children && Array.isArray(children)) {
        for (const child of children) {
            const { nodes: childNodes, edges: childEdges } =
                jsonToFlowElements(child, id, kind);

            nodes.push(...childNodes);
            edges.push(...childEdges);
        }
    }

    return { nodes, edges };
}







