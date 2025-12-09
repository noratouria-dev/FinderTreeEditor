import { useCallback } from "react";
import type { CustomNode, CustomEdge } from "../model/nodeTypes";
import { getDescendantIds } from "../utils/autoCollapse";
import { computeDepthsFromRoots } from "../utils/autoCollapse";
import { AUTO_OPEN_DEPTH } from "../utils/autoCollapse";

export function useToggleCollapse(
    getNodes: () => CustomNode[],
    getEdges: () => CustomEdge[],
    setNodes: (fn: (prev: CustomNode[]) => CustomNode[]) => void,
    setEdges: (fn: (prev: CustomEdge[]) => CustomEdge[]) => void,
    fitView?: () => void
) {
    return useCallback(
        (nodeId: string) => {
            const currentNodes = getNodes();
            const currentEdges = getEdges();

            const target = currentNodes.find((n) => n.id === nodeId);
            if (!target) return;

            const willCollapse = !target.data?.collapsed;
            const descendantSet = getDescendantIds(nodeId, currentEdges);

            if (willCollapse) {
                // Collapse
                setNodes((prev) =>
                    prev.map((n) => {
                        if (n.id === nodeId) {
                            return { ...n, data: { ...n.data, collapsed: true } };
                        }
                        if (descendantSet.has(n.id)) {
                            return { ...n, hidden: true };
                        }
                        return n;
                    })
                );

                setEdges((prev) =>
                    prev.map((e) => {
                        const inSubtree =
                            e.source === nodeId ||
                            descendantSet.has(e.source) ||
                            descendantSet.has(e.target);
                        return inSubtree ? { ...e, hidden: true } : e;
                    })
                );
            } else {
                // Expand
                const depths = computeDepthsFromRoots([nodeId], currentEdges, 0);

                const visibleIds = new Set<string>([nodeId]);
                const hasChildren = (id: string) =>
                    currentEdges.some((e) => e.source === id);

                descendantSet.forEach((id) => {
                    const relDepth = depths.get(id) ?? Number.POSITIVE_INFINITY;
                    if (relDepth <= AUTO_OPEN_DEPTH) {
                        visibleIds.add(id);
                    }
                });

                setNodes((prev) =>
                    prev.map((n) => {
                        if (n.id === nodeId) {
                            return {
                                ...n,
                                hidden: false,
                                data: { ...n.data, collapsed: false },
                            };
                        }

                        if (!descendantSet.has(n.id)) return n;

                        const relDepth = depths.get(n.id) ?? Number.POSITIVE_INFINITY;
                        const show = relDepth <= AUTO_OPEN_DEPTH;

                        return {
                            ...n,
                            hidden: !show,
                            data: {
                                ...n.data,
                                collapsed: show && relDepth === AUTO_OPEN_DEPTH && hasChildren(n.id)
                                    ? true
                                    : n.data?.collapsed,
                            },
                        };
                    })
                );

                setEdges((prev) =>
                    prev.map((e) => {
                        const inSubtree =
                            e.source === nodeId ||
                            descendantSet.has(e.source) ||
                            descendantSet.has(e.target);

                        if (!inSubtree) return e;

                        const show =
                            visibleIds.has(e.source) && visibleIds.has(e.target);

                        return { ...e, hidden: !show };
                    })
                );
            }

            if (fitView) {
                setTimeout(() => fitView(), 100);
            }
        },
        [getNodes, getEdges, setNodes, setEdges, fitView]
    );
}
