import type { NodeProps } from '@xyflow/react';
import type { CustomNode } from '../../model/nodeTypes';
import { BaseNode } from './BaseNode';

export function QuestionNode(props: NodeProps<CustomNode>) {
    return <BaseNode {...props} type="question" />;
}
