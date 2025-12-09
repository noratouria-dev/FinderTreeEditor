import type { ChangeEvent } from 'react';
import { Handle, Position, type NodeProps, useReactFlow, } from '@xyflow/react';
import type { CustomNode, CustomEdge } from '../../model/nodeTypes';
import { useEditableLabel } from '../../hooks/useEditableLabel';

export type BaseNodeType = 'question' | 'answer';

interface BaseNodeProps extends NodeProps<CustomNode> {
    type: BaseNodeType;
}

export function BaseNode(props: BaseNodeProps) {
    const { deleteElements } = useReactFlow<CustomNode, CustomEdge>();

    const { id, data, type } = props;
    const {
        label,
        onChangeLabel,
        onAddChild,
        onOpenProperties,
    } = data;

    const labelPrefix = type === 'question' ? 'Neue Frage...' : 'Neue Antwort...';

    const {
        editing,
        setEditing,
        value,
        setValue,
        inputRef,
        commit,
        onKeyDown,
    } = useEditableLabel(label ?? "", (val) => {
    onChangeLabel?.(id, val);
});

    const handleAddClick = () => onAddChild?.(id);
    const handleDeleteClick = () => deleteElements({ nodes: [{ id }] });
    const handlePropsClick = () => onOpenProperties?.(id);

    const handleLabelDoubleClick = () => setEditing(true)
        ;
    return (
        <div
            style={{
                position: "relative",
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid #555",
                background: "#ffffff",
                minWidth: 180,
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
            }}
        >
            <Handle type="target" position={Position.Left} />
            <Handle type="source" position={Position.Right} />

            <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.7 }}>
            </div>

            <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={commit}
                onKeyDown={onKeyDown}
                placeholder={`${labelPrefix}`}
                onDoubleClick={handleLabelDoubleClick}
                style={{
                    width: "100%",
                    borderRadius: 4,
                    border: "1px solid #ccc",
                    padding: "4px 6px",
                    fontSize: 13,
                }}
            />

            <div
                style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 6,
                    marginTop: 4,
                    fontSize: 12,
                }}
            >

                <button
                    type="button"
                    onClick={handlePropsClick}
                    title="Eigenschaften bearbeiten"
                    style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                    }}
                >
                    ⚙
                </button>

                <button
                    type="button"
                    onClick={handleAddClick}
                    title={type === "question" ? "Antwort hinzufügen" : "Frage hinzufügen"}
                    style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                    }}
                >
                    ＋
                </button>

                <button
                    type="button"
                    onClick={handleDeleteClick}
                    title="Knoten löschen"
                    style={{
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                    }}
                >
                    🗑
                </button>
            </div>
        </div>
    );
}

    
