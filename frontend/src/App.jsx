import React, { useState, useCallback, useMemo } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  addEdge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import axios from 'axios';
import { Play, Save, Check, Loader2 } from 'lucide-react';

import TextInputNode from './components/TextInputNode';
import ResultNode from './components/ResultNode';

// Assuming backend runs on port 5000 locally
const API_URL = 'http://localhost:5000/api';

const initialNodes = [
  {
    id: '1',
    type: 'textInput',
    position: { x: 100, y: 150 },
    data: { value: '', onChange: null },
  },
  {
    id: '2',
    type: 'resultOutput',
    position: { x: 600, y: 150 },
    data: { 
      result: '', 
      isLoading: false, 
      isError: false,
      isActive: false
    },
  },
];

const initialEdges = [
  { 
    id: 'e1-2', 
    source: '1', 
    target: '2', 
    animated: true, 
    style: { stroke: '#6366f1', strokeWidth: 2 } 
  },
];

export default function App() {
  // Force a hard reload once to clear Vite's stale state
  React.useEffect(() => {
    if (!sessionStorage.getItem('hard_reloaded_fix')) {
      sessionStorage.setItem('hard_reloaded_fix', 'true');
      window.location.reload(true);
    }
  }, []);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // Custom node types need to be memoized
  const nodeTypes = useMemo(() => ({
    textInput: TextInputNode,
    resultOutput: ResultNode,
  }), []);

  // Update node data when input changes
  const onInputChange = useCallback((newVal) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === '1') {
          return { ...node, data: { ...node.data, value: newVal } };
        }
        return node;
      })
    );
    // Reset save success if input changes
    setSaveSuccess(false);
  }, [setNodes]);

  // Inject the onChange handler into the first node immediately
  React.useEffect(() => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === '1' && !node.data.onChange) {
          return { ...node, data: { ...node.data, value: node.data.value, onChange: onInputChange } };
        }
        return node;
      })
    );
  }, [onInputChange, setNodes]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } }, eds)),
    [setEdges]
  );

  const getPrompt = () => {
    const inputNode = nodes.find((n) => n.id === '1');
    return inputNode?.data?.value || '';
  };

  const setOutputData = (newData) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === '2') {
          return { ...node, data: { ...node.data, ...newData } };
        }
        return node;
      })
    );
  };

  const handleRunFlow = async () => {
    const prompt = getPrompt();
    if (!prompt.trim()) return;

    setSaveSuccess(false);
    setOutputData({ isLoading: true, isError: false, result: '', isActive: true });

    try {
      const response = await axios.post(`${API_URL}/ask-ai`, { prompt });
      setOutputData({ 
        isLoading: false, 
        result: response.data.answer,
        isActive: false
      });
    } catch (error) {
      console.error("AI Error:", error);
      setOutputData({ 
        isLoading: false, 
        isError: true, 
        result: error.response?.data?.error || "Error fetching AI response. Please check backend connection. Have you started the backend server?",
        isActive: false
      });
    }
  };

  const handleSaveRun = async () => {
    const prompt = getPrompt();
    const resultNode = nodes.find((n) => n.id === '2');
    const aiResponse = resultNode?.data?.result;

    if (!prompt || !aiResponse || resultNode?.data?.isError) {
      alert("Please run the flow and get a successful response before saving.");
      return;
    }

    setIsSaving(true);
    try {
      await axios.post(`${API_URL}/save-run`, { prompt, aiResponse });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error("Save Error:", error);
      alert("Failed to save the run. Have you started the backend server and MongoDB?");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        colorMode="dark"
      >
        <Background color="#2b303b" gap={16} />
        <Controls />
      </ReactFlow>

      <div className="bottom-panel">
        <button 
          className="action-btn" 
          onClick={handleRunFlow}
          disabled={nodes.find(n => n.id === '2')?.data?.isLoading || !getPrompt().trim()}
        >
          {nodes.find(n => n.id === '2')?.data?.isLoading ? <Loader2 size={18} className="animate-spin" /> : <Play size={18} />}
          Run Flow
        </button>
        
        <button 
          className={`action-btn secondary`} 
          onClick={handleSaveRun}
          disabled={isSaving || !nodes.find(n => n.id === '2')?.data?.result || nodes.find(n => n.id === '2')?.data?.isError}
        >
          {isSaving ? (
            <Loader2 size={18} className="animate-spin" />
          ) : saveSuccess ? (
            <Check size={18} style={{ color: '#10b981' }} />
          ) : (
            <Save size={18} />
          )}
          {saveSuccess ? 'Saved' : 'Save'}
        </button>
      </div>
    </div>
  );
}
