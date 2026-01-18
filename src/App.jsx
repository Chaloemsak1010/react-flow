import React, { useState, useMemo } from 'react';
import DependencyGraph from './components/DependencyGraph';
import { apps, modules, relationships } from './data/mockData';
import { Search, Info } from 'lucide-react';

/* 
  Helper to layout nodes. 
*/
const getLayoutedElements = (nodes, edges, selectedId) => {
  const isFiltered = !!selectedId;
  
  // 1. Identify relevant items
  let relevantNodeIds = new Set();
  let relevantEdgeIds = new Set();
  
  if (isFiltered) {
    relevantNodeIds.add(selectedId);
    relationships.forEach((rel) => {
      // Direct connection
      if (rel.source === selectedId || rel.target === selectedId) {
        relevantNodeIds.add(rel.source);
        relevantNodeIds.add(rel.target);
        relevantEdgeIds.add(`e-${rel.source}-${rel.target}`);
      }
    });
  } else {
    // Show all
    apps.forEach(a => relevantNodeIds.add(a.id));
    modules.forEach(m => relevantNodeIds.add(m.id));
    relationships.forEach((rel) => relevantEdgeIds.add(`e-${rel.source}-${rel.target}`));
  }

  // 2. Create ReactFlow Nodes
  const nodesList = [];
  
  const columnX_Apps = 0;
  const columnX_Modules = 400;
  let appY = 0;
  let modY = 0;
  const gapY = 120; // Increased gap for tooltips

  apps.forEach(app => {
    if (relevantNodeIds.has(app.id)) {
      nodesList.push({
        id: app.id,
        type: 'custom', // Use our custom node
        data: { label: app.name, description: app.description, type: 'App' },
        position: { x: columnX_Apps, y: appY },
        // Styles are now handled by CustomNode, but we can pass basics or size if needed
        // ReactFlow wraps our CustomNode, so passing style here applies to wrapper
        style: { width: 180 }, 
      });
      appY += gapY;
    }
  });

  modules.forEach(mod => {
    if (relevantNodeIds.has(mod.id)) {
      nodesList.push({
        id: mod.id,
        type: 'custom', // Use our custom node
        data: { label: mod.name, description: mod.description, type: 'Module' },
        position: { x: columnX_Modules, y: modY },
        style: { width: 180 },
      });
      modY += gapY;
    }
  });

  // 3. Create ReactFlow Edges
  const edgesList = relationships
    .map(rel => ({
      id: `e-${rel.source}-${rel.target}`,
      source: rel.source,
      target: rel.target,
      animated: true,
      style: { stroke: '#94a3b8', strokeWidth: 2 }, // Slate-400
    }))
    .filter(e => isFiltered ? relevantEdgeIds.has(e.id) : true);

  return { nodes: nodesList, edges: edgesList };
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  // Combine lists for search
  const allItems = useMemo(() => [...apps, ...modules], []);

  const filteredItems = useMemo(() => {
    if (!searchTerm) return [];
    return allItems.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allItems]);

  const { nodes, edges } = useMemo(() => {
    return getLayoutedElements(null, null, selectedId);
  }, [selectedId]);

  return (
    <div className="flex h-screen w-full bg-white text-slate-900 font-sans overflow-hidden">
      {/* Sidebar / Search Panel */}
      <div className="w-80 flex-shrink-0 border-r border-slate-200 bg-slate-50 p-4 flex flex-col shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] z-20">
        <h1 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          Nexus Graph
        </h1>
        
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search App or Module..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all shadow-sm"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>

        {/* Search Results */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
          {searchTerm && filteredItems.length === 0 && (
            <div className="text-slate-500 text-sm text-center py-4">No results found</div>
          )}
          
          {(!searchTerm ? allItems : filteredItems).map(item => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`w-full text-left p-3 rounded-lg border transition-all duration-200 group relative overflow-hidden ${
                selectedId === item.id 
                  ? 'bg-blue-50 border-blue-200 ring-1 ring-blue-200' 
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className={`text-sm font-semibold ${selectedId === item.id ? 'text-blue-700' : 'text-slate-700'}`}>
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-1 truncate max-w-[180px]">{item.description}</div>
                </div>
                {item.id.startsWith('app') ? (
                  <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded font-medium">APP</span>
                ) : (
                  <span className="text-[10px] bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded font-medium">MOD</span>
                )}
              </div>
            </button>
          ))}
        </div>
        
        {selectedId && (
          <button 
            onClick={() => setSelectedId(null)}
            className="mt-4 w-full py-2 text-sm text-slate-500 hover:text-slate-800 border border-dashed border-slate-300 hover:border-slate-400 rounded transition-colors"
          >
            Clear Selection
          </button>
        )}
      </div>

      {/* Main Graph Area */}
      <div className="flex-1 relative bg-white">
        <div className="absolute inset-0 z-0">
          <DependencyGraph nodes={nodes} edges={edges} />
        </div>
        
        {/* Overlay Info */}
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white/90 backdrop-blur border border-slate-200 p-4 rounded-xl shadow-xl max-w-xs">
            <h3 className="text-sm font-semibold text-slate-600 flex items-center gap-2 mb-3">
              <Info className="w-4 h-4" /> Impact Legend
            </h3>
            <div className="space-y-3 text-xs text-slate-600">
               <p className="leading-relaxed">
                Hover over nodes to see descriptions of capabilities and potential impact.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-white border-2 border-blue-500"></div>
                <span>Application (Consumer)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-white border-2 border-emerald-500"></div>
                <span>Module (Provider)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
