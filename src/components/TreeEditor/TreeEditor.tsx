import { useMemo, useCallback, useEffect, useState, useRef, } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    useNodesState,
    useEdgesState,
    BackgroundVariant,
    MiniMap,
    type OnBeforeDelete,
} from '@xyflow/react';
import { v4 as uuidv4 } from 'uuid';
import '@xyflow/react/dist/style.css';
import '../../styles/TreeEditor.css'
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import IconButton from '@mui/material/IconButton';
import type { CustomNode, CustomEdge, NodeData } from '../../model/nodeTypes';
import { QuestionNode } from "../nodes/QuestionNode";
import { AnswerNode } from "../nodes/AnswerNode";
import { PropertiesModal } from '../PropertiesModal/PropertiesModal';
import { ImportExportBar } from '../Toolbar/ImportExportBar';
import { autoLayout } from '../../utils/autoLayoutDagre';
import { useJsonImportExport } from '../../utils/useJsonImportExport';
import { useToggleCollapse } from '../../hooks/useToggleCollapse';



const initialNodes: CustomNode[] = [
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
const initialEdges: CustomEdge[] = [];

export default function TreeEditor() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgeChange] = useEdgesState(initialEdges);
    const [propertiesNodeId, setPropertiesNodeId] = useState<string | null>(null);
    const [propertiesDraft, setPropertiesDraft] = useState<Record<string, string>>({});
    const [propertiesNodeLabel, setPropertiesNodeLabel] = useState<string | undefined>(undefined);
    const nodesRef = useRef<CustomNode[]>(initialNodes);
    const edgesRef = useRef<CustomEdge[]>(initialEdges);
    const getNodes = useCallback(() => nodesRef.current, []);
    const getEdges = useCallback(() => edgesRef.current, []);
    const toggleCollapse = useToggleCollapse(getNodes, getEdges, setNodes, setEdges);

    const {
        fileInputRef,
        handleImportClick,
        handleFileChange,
        handleExportClick,
    } = useJsonImportExport({
        setNodes,
        setEdges,
        nodesRef,
        edgesRef,
    });

    // Callbacks

    useEffect(() => {
        nodesRef.current = nodes;
    }, [nodes]);
    useEffect(() => {
        edgesRef.current = edges;
    }, [edges]);

    const onAutoLayout = useCallback(() => {
        setNodes((prevNodes) => autoLayout(prevNodes, edges));
    }, [edges, setNodes]);


    const onOpenProperties = useCallback((id: string) => {
        const node = nodesRef.current.find((n) => n.id === id);
        if (!node) return;

        const props = (node.data.properties ?? {}) as Record<string, string>;
        setPropertiesNodeId(id);
        setPropertiesNodeLabel(node.data.label);
        setPropertiesDraft(props);
    }, []);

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
        }, [setNodes]
    );

    const onBeforeDelete: OnBeforeDelete<CustomNode, CustomEdge> = useCallback(
        async ({ nodes: nodesToDelete }) => {
            const allEdges = edgesRef.current;
            const allNodes = nodesRef.current;

            // IDs der initial zu löschenden Knoten
            const initialNodeIds = nodesToDelete.map((node) => node.id);

            // Prüfen, ob einer der Knoten Kinder hat
            const hasChildren = initialNodeIds.some((nodeId) =>
                allEdges.some((edge) => edge.source === nodeId)
            );

            // Wenn kein Knoten Kinder hat → normal löschen
            if (!hasChildren) {
                return true;
            }

            // Warnhinweis wie im alten Projekt
            const confirmDelete = window.confirm(
                "Dieser Knoten hat untergeordnete Knoten. Möchtest du den gesamten Teilbaum löschen?"
            );
            if (!confirmDelete) {
                return false;
            }

            // Rekursive Funktion zum Finden aller Nachkommen
            const findDescendants = (nodeId: string): string[] => {
                const directChildren = allEdges
                    .filter((edge) => edge.source === nodeId)
                    .map((edge) => edge.target);

                const descendants = directChildren.flatMap((childId) =>
                    findDescendants(childId)
                );

                return [...directChildren, ...descendants];
            };

            // Menge aller zu löschenden Node-IDs
            const nodeIdsToDelete = new Set<string>();

            initialNodeIds.forEach((id) => {
                nodeIdsToDelete.add(id);
                findDescendants(id).forEach((descId) => nodeIdsToDelete.add(descId));
            });

            const nodeObjectsToDelete = allNodes.filter((node) =>
                nodeIdsToDelete.has(node.id)
            );
            const edgeObjectsToDelete = allEdges.filter(
                (edge) =>
                    nodeIdsToDelete.has(edge.source) ||
                    nodeIdsToDelete.has(edge.target)
            );
            return {
                nodes: nodeObjectsToDelete,
                edges: edgeObjectsToDelete,
            };
        },
        []
    );

    const onAddChild = useCallback(
        (parentId: string) => {
            const currentNodes = nodesRef.current;
            const currentEdges = edgesRef.current;

            // 1. Parent-Knoten finden
            const parent = currentNodes.find((n) => n.id === parentId);
            if (!parent) return;

            const parentData = parent.data as NodeData;
            const parentKind = parentData.type as "question" | "answer";

            // 2. Alle ausgehenden Kanten dieses Parents holen
            const outgoingEdges = currentEdges.filter((e) => e.source === parentId);

            // 3. Regel wie im alten AnswerNode:
            //    Eine Antwort darf nur eine einzige Folgefrage haben.
            if (parentKind === "answer" && outgoingEdges.length > 0) {
                alert("Eine Antwort kann nur zu einer einzigen Folgefrage führen.");
                return;
            }

            // 4. Kind-Typ bestimmen (fachlich)
            const childKind: "question" | "answer" =
                parentKind === "question" ? "answer" : "question";

            // 5. React-Flow-Node-Typ bestimmen
            const childNodeType: CustomNode["type"] =
                childKind === "question" ? "questionNode" : "answerNode";

            // 6. Neue ID
            const newId = uuidv4();

            // 7. Position wie früher: rechts daneben, darunter gestapelt pro Kind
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
                    // "type" im data-Objekt: fachliche Art des Knotens
                    type: childKind,
                    properties: {},
                    onChangeLabel,
                    onAddChild,
                    onOpenProperties,
                    onChangeProperties,
                } as NodeData,
            };

            // 8. Neue Kante hinzufügen
            const newEdge: CustomEdge = {
                id: `e-${parentId}-${newId}`,
                source: parentId,
                target: newId,
            };

            // 9. State aktualisieren
            setNodes((prev) => [...prev, newNode]);
            setEdges((prev) => [...prev, newEdge]);
        },
        [setNodes, setEdges, onChangeLabel, onOpenProperties, onChangeProperties]
    );

    const nodeTypes = useMemo(
        () => ({
            questionNode: QuestionNode,
            answerNode: AnswerNode,
        }),
        []
    );

    useEffect(() => {
        setNodes((prev) => {
            const needsUpdate = prev.some(
                (n) =>
                    !n.data.onChangeLabel ||
                    !n.data.onAddChild ||
                    !n.data.onOpenProperties ||
                    !n.data.onChangeProperties ||
                    !n.data.onToggleCollapse
            );
            if (!needsUpdate) return prev;

            return prev.map((n) => ({
                ...n,
                data: {
                    ...n.data,
                    onChangeLabel,
                    onAddChild,
                    onOpenProperties,
                    onChangeProperties,
                    onToggleCollapse: toggleCollapse,
                },
            }));
        });
    }, [nodes, onChangeLabel, onAddChild, onOpenProperties, onChangeProperties, toggleCollapse, setNodes]);



    return (
        <>
            <div className='tree-editor-wrapper'
                style={{
                    width: "100%",
                    height: "100vh",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <ImportExportBar
                    onImportClick={handleImportClick}
                    onExportClick={handleExportClick}

                />

                <input
                    type="file"
                    accept=".json,application/json"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                />
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgeChange}
                    onBeforeDelete={onBeforeDelete}
                    nodeTypes={nodeTypes}
                    fitView
                >
                    <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                    <Controls>
                        <IconButton>
                            <AutoAwesomeOutlinedIcon
                                onClick={onAutoLayout}
                                style={{ fontSize: "1.3rem", color: '#585858'}}
                            ></AutoAwesomeOutlinedIcon>
                        </IconButton>

                    </Controls>
                    <MiniMap zoomable pannable />

                </ReactFlow>

                <PropertiesModal
                    open={propertiesNodeId !== null}
                    nodeLabel={propertiesNodeLabel}
                    properties={propertiesDraft}
                    onClose={() => setPropertiesNodeId(null)}
                    onSave={(props) => {
                        if (!propertiesNodeId) return;
                        onChangeProperties(propertiesNodeId, props);
                    }}
                />
            </div>
        </>
    );
}
