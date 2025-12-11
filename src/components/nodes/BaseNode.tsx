import { Handle, Position, type NodeProps, useReactFlow, } from '@xyflow/react';
import type { CustomNode, CustomEdge } from '../../model/nodeTypes';
import { useEditableLabel } from "../../hooks/useEditableLabel";
import { EditableLabel } from './EditableLabel';
import "../../styles/BaseNode.css"
import EditDocumentIcon from '@mui/icons-material/EditDocument';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import IconButton from '@mui/material/IconButton';

export type BaseNodeType = 'question' | 'answer';

interface BaseNodeProps extends NodeProps<CustomNode> {
    type: BaseNodeType;
}

export function BaseNode(props: BaseNodeProps) {
    const { deleteElements } = useReactFlow<CustomNode, CustomEdge>();
    const { id, data, type } = props;
    const { label, onChangeLabel, onAddChild, onOpenProperties, onToggleCollapse, collapsed } = data;

    const labelPrefix = type === 'question' ? 'Neue Frage...' : 'Neue Antwort...';
    const nodeClass = `${type}-node`;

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
    const handleCollapseClick = () => onToggleCollapse?.(id);

    const titleProp = "Eigenschaften bearbeiten"
    const titleAddChild = type === 'question' ? 'Neue Frage...' : 'Neue Antwort...';
    const titleCollapse = data.collapsed ? "Ausklappen" : "Einklappen"

    return (
        <>
            <div className={`node-base ${nodeClass}`} onDoubleClick={() => setEditing(true)} >

                <div className={`row1 ${nodeClass}`} />

                <div className={`row2 ${nodeClass}`}>
                    <div className={`node-label ${nodeClass ?? ""}`} >
                        <EditableLabel
                            editing={editing}
                            value={value}
                            placeholder={labelPrefix}
                            inputRef={inputRef}
                            onChange={(val) => setValue(val)}
                            onBlur={commit}
                            onKeyDown={onKeyDown}
                            className={nodeClass}
                        />
                    </div>
                    <IconButton
                        onClick={handleAddClick}
                        title={titleAddChild}
                        aria-label={titleAddChild}
                    >
                        <AddCircleOutlineOutlinedIcon />
                    </IconButton>

                    <IconButton
                        onClick={handleCollapseClick}
                        title={titleCollapse}
                        aria-label={titleCollapse}
                    >
                        <ShareOutlinedIcon />
                    </IconButton>
                </div>

                <div className={`row3 ${nodeClass}`}>
                    <IconButton
                        onClick={handlePropsClick}
                        title={titleProp}
                        aria-label={titleProp}
                    >
                        <EditDocumentIcon />
                    </IconButton>

                    <IconButton
                        onClick={handleDeleteClick}
                        title="Knoten löschen"
                        aria-label="Knoten löschen"
                    >
                        <DeleteOutlinedIcon />
                    </IconButton>
                </div>

                <Handle type="target" position={Position.Left} />
                <Handle type="source" position={Position.Right} />
            </div>

        </>

    );
}


