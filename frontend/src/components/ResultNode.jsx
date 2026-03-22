import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Sparkles } from 'lucide-react';

export default function ResultNode({ data }) {
  return (
    <div className="custom-node" style={{ borderColor: data.isActive ? '#6366f1' : 'var(--border-color)' }}>
      <Handle
        type="target"
        position={Position.Left}
        id="a"
        style={{ background: '#6366f1' }}
      />
      <div className="custom-node-header">
        <Sparkles size={16} className="custom-node-icon" style={{ color: data.isError ? '#ef4444' : '#6366f1' }} />
        <span>AI Response</span>
      </div>
      <div className="custom-node-body">
        <div className="custom-node-output nodrag nopan" style={{ color: data.isError ? '#fca5a5' : 'var(--text-main)', cursor: 'text' }}>
          {data.isLoading ? (
            <span className="loading-dots">Generating</span>
          ) : (
            data.result || <span style={{ color: 'var(--text-muted)' }}>Waiting for prompt...</span>
          )}
        </div>
      </div>
    </div>
  );
}
