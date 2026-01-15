import type { RefObject } from "react";
import type { OnBeforeDelete } from "@xyflow/react";
import type { CustomEdge, CustomNode } from "../model/nodeTypes";

type DeleteSubtreeArgs = {
    nodesRef: RefObject<CustomNode[]>;
    edgesRef: RefObject<CustomEdge[]>;
};

export function createOnBeforeDelete({
    nodesRef,
    edgesRef,
}: DeleteSubtreeArgs): OnBeforeDelete<CustomNode, CustomEdge> {
    return async ({ nodes: nodesToDelete }) => {
        const allEdges = edgesRef.current;
        const allNodes = nodesRef.current;

        const initialNodeIds = nodesToDelete.map((node) => node.id);

        const hasChildren = initialNodeIds.some((nodeId) =>
            allEdges.some((edge) => edge.source === nodeId)
        );

        if (!hasChildren) {
            return true;
        }

        const confirmDelete = window.confirm(
            "Dieser Knoten hat untergeordnete Knoten. Möchtest du den gesamten Teilbaum löschen?"
        );
        if (!confirmDelete) {
            return false;
        }

        const findDescendants = (nodeId: string): string[] => {
            const directChildren = allEdges
                .filter((edge) => edge.source === nodeId)
                .map((edge) => edge.target);

            const descendants = directChildren.flatMap((childId) => findDescendants(childId));

            return [...directChildren, ...descendants];
        };

        const nodeIdsToDelete = new Set<string>();

        initialNodeIds.forEach((id) => {
            nodeIdsToDelete.add(id);
            findDescendants(id).forEach((descId) => nodeIdsToDelete.add(descId));
        });

        const nodeObjectsToDelete = allNodes.filter((node) => nodeIdsToDelete.has(node.id));
        const edgeObjectsToDelete = allEdges.filter(
            (edge) =>
                nodeIdsToDelete.has(edge.source) ||
                nodeIdsToDelete.has(edge.target)
        );

        return {
            nodes: nodeObjectsToDelete,
            edges: edgeObjectsToDelete,
        };
    };
}
