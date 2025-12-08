import type { NodeProps } from '@xyflow/react';
import type { CustomNode } from '../../model/nodeTypes';
import { BaseNode } from './BaseNode';

export function AnswerNode(props: NodeProps<CustomNode>) {
    return <BaseNode {...props} type="answer" />;
}
