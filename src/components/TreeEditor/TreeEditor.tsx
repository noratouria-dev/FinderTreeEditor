import { useMemo, useCallback, useEffect, useRef, } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    useNodesState,
    useEdgesState,
    BackgroundVariant,
    MiniMap,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import IconButton from '@mui/material/IconButton';
import type { CustomNode, CustomEdge } from '../../model/nodeTypes';
import { QuestionNode } from "../nodes/QuestionNode";
import { AnswerNode } from "../nodes/AnswerNode";
import { PropertiesModal } from '../PropertiesModal/PropertiesModal';
import { usePropertiesModal } from '../../utils/usePropertiesModal';
import { ImportExportBar } from '../Toolbar/ImportExportBar';
import { autoLayout } from '../../utils/autoLayoutDagre';
import { useJsonImportExport } from '../../utils/useJsonImportExport';
import { useToggleCollapse } from '../../hooks/useToggleCollapse';
import { initialNodes, initialEdges } from '../../utils/initialStates';
import { createOnBeforeDelete } from '../../utils/deleteSubtree';
import { createOnAddChild } from '../../utils/addChild';

//Auslagerung umgesetzt: onBeforeDelete und onAddChild liegen jetzt in Utilities 
// und werden in TreeEditor via useCallback stabilisiert. 
// Die TreeEditor-Logik bleibt schlank, und die Handler werden weiterhin über den bestehenden Effect in die Node-Daten injiziert.

export default function TreeEditor() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgeChange] = useEdgesState(initialEdges);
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
    } = useJsonImportExport({ setNodes, setEdges, nodesRef, edgesRef, });

    useEffect(() => {
        nodesRef.current = nodes;
    }, [nodes]);
    useEffect(() => {
        edgesRef.current = edges;
    }, [edges]);

    const onAutoLayout = useCallback(() => {
        setNodes((prevNodes) => autoLayout(prevNodes, edges));
    }, [edges, setNodes]);


    const {
        propertiesNodeId,
        propertiesDraft,
        propertiesNodeLabel,
        onOpenProperties,
        onChangeProperties,
        onChangeLabel,
        onCloseProperties,
    } = usePropertiesModal({ nodesRef, setNodes });

    const onBeforeDelete = useCallback(
        createOnBeforeDelete({ nodesRef, edgesRef }),
        [nodesRef, edgesRef]
    );

    const onAddChild = useCallback(
        createOnAddChild({
            nodesRef,
            edgesRef,
            setNodes,
            setEdges,
            onChangeLabel,
            onOpenProperties,
            onChangeProperties,
        }),
        [nodesRef, edgesRef, setNodes, setEdges, onChangeLabel, onOpenProperties, onChangeProperties]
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
                <ImportExportBar onImportClick={handleImportClick} onExportClick={handleExportClick} />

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
                            <AutoAwesomeOutlinedIcon onClick={onAutoLayout} style={{ fontSize: "1.3rem", color: '#585858' }}></AutoAwesomeOutlinedIcon>
                        </IconButton>
                    </Controls>
                    <MiniMap zoomable pannable />

                </ReactFlow>

                <PropertiesModal
                    open={propertiesNodeId !== null}
                    nodeLabel={propertiesNodeLabel}
                    properties={propertiesDraft}
                    onClose={onCloseProperties}
                    onSave={(props) => {
                        if (!propertiesNodeId) return;
                        onChangeProperties(propertiesNodeId, props);
                    }}
                />
            </div>
        </>
    );
}




