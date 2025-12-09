import { useRef, useCallback } from "react";
import type { ChangeEventHandler, RefObject } from "react";
import type { CustomNode, CustomEdge } from "../model/nodeTypes";
import { jsonToFlowElements } from "./jsonToReactFlow";
import { flowToJson } from "./flowToJson";
import { autoLayout } from "./autoLayoutDagre";

interface UseJsonImportExportParams {
    setNodes: (
        value: CustomNode[] | ((prev: CustomNode[]) => CustomNode[])
    ) => void;
    setEdges: (
        value: CustomEdge[] | ((prev: CustomEdge[]) => CustomEdge[])
    ) => void;
    nodesRef: RefObject<CustomNode[]>;
    edgesRef: RefObject<CustomEdge[]>;
}

export function useJsonImportExport({ setNodes, setEdges, nodesRef, edgesRef, }: UseJsonImportExportParams) {
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleImportClick = useCallback(() => {
        fileInputRef.current?.click();
    }, []);

    const handleFileChange: ChangeEventHandler<HTMLInputElement> = useCallback(
        async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            try {
                const rawJson = JSON.parse(await file.text());

                let { nodes: newNodes, edges: newEdges } =
                    jsonToFlowElements(rawJson);

                newNodes = autoLayout(newNodes, newEdges);

                setNodes(newNodes);
                setEdges(newEdges);
            } catch (err) {
                console.error("Import fehlgeschlagen", err);
                alert(
                    "Die Datei konnte nicht importiert werden. Prüfe bitte die Konsole."
                );
            } finally {
                e.target.value = "";
            }
        },
        [setNodes, setEdges]
    );


    const handleExportClick = useCallback(() => {
        const nodes = nodesRef.current ?? [];
        const edges = edgesRef.current ?? [];

        const jsonOutput = flowToJson(nodes, edges);
        const jsonString = JSON.stringify(jsonOutput, null, 2);

        const blob = new Blob([jsonString], { type: "application/json" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "entscheidungsbaum.json";
        a.click();

        URL.revokeObjectURL(url);

        console.log("Exportierter Baum:", jsonString);
    }, [nodesRef, edgesRef]);

    return {
        fileInputRef,
        handleImportClick,
        handleFileChange,
        handleExportClick,
    };
}
