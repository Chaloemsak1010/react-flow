import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import CustomNode from './CustomNode';

const DependencyGraph = ({ nodes, edges }) => {
  const nodeTypes = useMemo(() => ({ custom: CustomNode }), []);
  
  const [nodesState, setNodes, onNodesChange] = useNodesState(nodes);
  const [edgesState, setEdges, onEdgesChange] = useEdgesState(edges);

  React.useEffect(() => {
    setNodes(nodes);
    setEdges(edges);
  }, [nodes, edges, setNodes, setEdges]);
  
  return (
    <div className="w-full h-full bg-slate-50 border border-slate-200 rounded-lg overflow-hidden shadow-sm">
      <ReactFlow
        nodes={nodesState}
        edges={edgesState}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-right"
      >
        <Background color="#cbd5e1" gap={16} size={1} />
        <Controls className="bg-white border-slate-200 fill-slate-500 text-slate-500" />
      </ReactFlow>
    </div>
  );
};

export default DependencyGraph;
