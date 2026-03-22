import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { MessageSquare } from 'lucide-react';

export default function TextInputNode({ data }) {
  const onChange = (e) => {
    if (data.onChange) {
      data.onChange(e.target.value);
    }
  };

  return (
    <div className="custom-node">
      <div className="custom-node-header">
        <MessageSquare size={16} className="custom-node-icon" />
        <span>Input Prompt</span>
      </div>
      <div className="custom-node-body">
        <textarea
          className="custom-node-input nodrag nopan"
          placeholder="Type your prompt here... (e.g., What is the capital of France?)"
          value={data.value || ''}
          onChange={onChange}
        />
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="a"
        style={{ background: '#6366f1' }}
      />
    </div>
  );
}
