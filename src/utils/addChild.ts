import { v4 as uuidv4 } from "uuid";
import type { Dispatch, RefObject, SetStateAction } from "react";
import type { CustomEdge, CustomNode, NodeData } from "../model/nodeTypes";

//In addChild.ts wird onAddChild im neuen Node nicht gesetzt, weil der Handler im TreeEditor entsteht. 
//Der bestehende Effect in TreeEditor.tsx ergänzt ihn direkt nach dem Render.
type AddChildArgs = {
    nodesRef: RefObject<CustomNode[]>;
    edgesRef: RefObject<CustomEdge[]>;
    setNodes: Dispatch<SetStateAction<CustomNode[]>>;
    setEdges: Dispatch<SetStateAction<CustomEdge[]>>;
    onChangeLabel: (id: string, newLabel: string) => void;
    onOpenProperties: (id: string) => void;
    onChangeProperties: (id: string, properties: Record<string, string>) => void;
};

export function createOnAddChild({
    nodesRef,
    edgesRef,
    setNodes,
    setEdges,
    onChangeLabel,
    onOpenProperties,
    onChangeProperties,
}: AddChildArgs) {
    return (parentId: string) => {
        const currentNodes = nodesRef.current;
        const currentEdges = edgesRef.current;

        const parent = currentNodes.find((n) => n.id === parentId);
        if (!parent) return;

        const parentData = parent.data as NodeData;
        const parentKind = parentData.type as "question" | "answer";

        const outgoingEdges = currentEdges.filter((e) => e.source === parentId);

        if (parentKind === "answer" && outgoingEdges.length > 0) {
            alert("Eine Antwort kann nur zu einer einzigen Folgefrage führen.");
            return;
        }

        const childKind: "question" | "answer" =
            parentKind === "question" ? "answer" : "question";

        const childNodeType: CustomNode["type"] =
            childKind === "question" ? "questionNode" : "answerNode";

        const newId = uuidv4();

        const childIndex = outgoingEdges.length;
        const newNode: CustomNode = {
            id: newId,
            type: childNodeType,
            position: {
                x: parent.position.x + 250,
                y: parent.position.y + childIndex * 80,
            },
            data: {
                label: "",
                type: childKind,
                properties: {},
                onChangeLabel,
                onOpenProperties,
                onChangeProperties,
            } as NodeData,
        };

        const newEdge: CustomEdge = {
            id: `e-${parentId}-${newId}`,
            source: parentId,
            target: newId,
        };

        setNodes((prev) => [...prev, newNode]);
        setEdges((prev) => [...prev, newEdge]);
    };
}
