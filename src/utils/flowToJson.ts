import { type CustomNode, type CustomEdge } from "../model/nodeTypes";

interface FinderJsonNode {
    text: string;
    children?: FinderJsonNode[];
    [key: string]: unknown;
}

function findRootNode(nodes: CustomNode[], edges: CustomEdge[]): CustomNode | undefined {                               
    const targets = new Set(edges.map(edge => edge.target));                                                          
    return nodes.find(node => !targets.has(node.id));                                                               
}


export function flowToJson(nodes: CustomNode[], edges: CustomEdge[], nodeID?: String): FinderJsonNode | null {
    const root = nodeID
        ? nodes.find(n => n.id === nodeID)
        : findRootNode(nodes, edges);

    if (!root) return null;

    const { label = "", properties = {} } = root.data ?? {};


    const childrenEdges = edges.filter(e => e.source === root.id);
    const childrenNode = childrenEdges
        .map(e => flowToJson(nodes, edges, e.target))
        .filter((c): c is FinderJsonNode => c !== null);

    const json: FinderJsonNode = {
        text: label,
        ...properties,
    };

    if (childrenNode.length > 0) {
        json.children = childrenNode;
    }

    return json;
}



