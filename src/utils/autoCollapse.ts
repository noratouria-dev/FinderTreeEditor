import type { CustomNode, CustomEdge } from "../model/nodeTypes";

export const AUTO_OPEN_DEPTH = 2;

export const getDescendantIds = (rootId: string, edges: CustomEdge[]): Set<string> => {
    const set = new Set<string>();
    const walk = (id: string) => {
        edges.forEach((edge) => {
            if (edge.source === id) {
                set.add(edge.target);
                walk(edge.target);
            }
        });
    };
    walk(rootId);
    return set;
};

export const computeDepthsFromRoots = (
    rootIds: string[],
    edges: CustomEdge[],
    initialDepth = 0
): Map<string, number> => {
    const depths = new Map<string, number>();
    const queue: Array<{ id: string; depth: number }> = rootIds.map((id) => ({ id, depth: initialDepth }));

    while (queue.length > 0) {
        const { id, depth } = queue.shift() as { id: string; depth: number };
        if (!depths.has(id)) depths.set(id, depth);

        edges
            .filter((e) => e.source === id)
            .forEach((e) => queue.push({ id: e.target, depth: depth + 1 }));
    }
    return depths;
};

export const applyAutoCollapseDepth = (
    nodes: CustomNode[],
    edges: CustomEdge[]
): { nodes: CustomNode[]; edges: CustomEdge[] } => {
    const rootNodes = nodes.filter((n) => !edges.some((e) => e.target === n.id));
    const depths = computeDepthsFromRoots(rootNodes.map((n) => n.id), edges);

    const collapsedRoots = nodes.filter(
        (n) => (depths.get(n.id) ?? 0) === AUTO_OPEN_DEPTH && edges.some((e) => e.source === n.id)
    );

    const idsToHide = new Set<string>();
    collapsedRoots.forEach((r) =>
        getDescendantIds(r.id, edges).forEach((id) => idsToHide.add(id))
    );

    const nextNodes = nodes.map((n) => {
        if (collapsedRoots.some((r) => r.id === n.id)) {
            return { ...n, data: { ...n.data, collapsed: true } };
        }
        if (idsToHide.has(n.id)) return { ...n, hidden: true };
        return n;
    });

    const nextEdges = edges.map((e) =>
        idsToHide.has(e.source) || idsToHide.has(e.target) ? { ...e, hidden: true } : e
    );

    return { nodes: nextNodes, edges: nextEdges };
};
