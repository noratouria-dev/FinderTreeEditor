import { useCallback, useState, type Dispatch, type RefObject, type SetStateAction } from "react";
import type { CustomNode } from "../model/nodeTypes";

type UsePropertiesModalArgs = {
    nodesRef: RefObject<CustomNode[]>;
    setNodes: Dispatch<SetStateAction<CustomNode[]>>;
};

export function usePropertiesModal({ nodesRef, setNodes }: UsePropertiesModalArgs) {
    const [propertiesNodeId, setPropertiesNodeId] = useState<string | null>(null);
    const [propertiesDraft, setPropertiesDraft] = useState<Record<string, string>>({});
    const [propertiesNodeLabel, setPropertiesNodeLabel] = useState<string | undefined>(undefined);

    const onOpenProperties = useCallback((id: string) => {
        const node = nodesRef.current.find((n) => n.id === id);
        if (!node) return;

        const props = (node.data.properties ?? {}) as Record<string, string>;
        setPropertiesNodeId(id);
        setPropertiesNodeLabel(node.data.label);
        setPropertiesDraft(props);
    }, [nodesRef]);

    const onChangeProperties = useCallback(
        (id: string, properties: Record<string, string>) => {
            setNodes((prev) =>
                prev.map((n) =>
                    n.id === id ? { ...n, data: { ...n.data, properties } } : n
                )
            );
        },
        [setNodes]
    );

    const onChangeLabel = useCallback(
        (id: string, newLabel: string) => {
            setNodes((prev) =>
                prev.map((n) =>
                    n.id === id ? { ...n, data: { ...n.data, label: newLabel } } : n
                )
            );
        },
        [setNodes]
    );

    const onCloseProperties = useCallback(() => {
        setPropertiesNodeId(null);
    }, []);

    return {
        propertiesNodeId,
        propertiesDraft,
        propertiesNodeLabel,
        onOpenProperties,
        onChangeProperties,
        onChangeLabel,
        onCloseProperties,
    };
}
