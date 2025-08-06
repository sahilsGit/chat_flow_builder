import React, { useState, useCallback, useMemo, useEffect } from "react";
import {
  ReactFlow,
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Panel,
  ReactFlowProvider,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { Button } from "../ui/button";
import NodesPanel from "./NodesPanel";
import SettingsPanel from "./SettingsPanel";
import TextNode from "./nodes/TextNode";
import { useTheme } from "@/hooks/useTheme";

// Initial nodes for demo
const initialNodes = [
  {
    id: "1",
    type: "textNode",
    position: { x: 250, y: 25 },
    data: { text: "Hello! Welcome to our chatbot." },
  },
];

const initialEdges = [];

const FlowBuilderInner = () => {
  const { theme } = useTheme();
  const { screenToFlowPosition } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [saveError, setSaveError] = useState("");

  // Load saved flow on component mount
  useEffect(() => {
    try {
      const savedFlow = localStorage.getItem("chatbotFlow");
      if (savedFlow) {
        const flowData = JSON.parse(savedFlow);
        if (flowData.nodes && flowData.edges) {
          setNodes(flowData.nodes);
          setEdges(flowData.edges);
        }
      }
    } catch (error) {
      console.error("Error loading saved flow:", error);
    }
  }, [setNodes, setEdges]);

  // Define custom node types
  const nodeTypes = useMemo(
    () => ({
      textNode: TextNode,
    }),
    []
  );

  // Handle connection between nodes
  const onConnect = useCallback(
    (params) => {
      // Check if source already has an outgoing edge
      const sourceHasEdge = edges.some((edge) => edge.source === params.source);
      if (sourceHasEdge) {
        return; // Don't allow multiple edges from same source
      }
      setEdges((eds) => addEdge(params, eds));
    },
    [edges, setEdges]
  );

  // Handle node selection
  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  // Handle clicking on empty space to deselect
  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  // Add new node from drag and drop
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData("application/reactflow");
      if (typeof type === "undefined" || !type) {
        return;
      }

      // Convert screen coordinates to flow coordinates
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `${Date.now()}`, // Use timestamp for unique ID
        type: "textNode",
        position,
        data: { text: "New message" },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  // Handle node deletion
  const onNodesDelete = useCallback(
    (nodesToDelete) => {
      // Remove edges connected to deleted nodes
      const nodeIds = nodesToDelete.map((node) => node.id);
      setEdges((eds) =>
        eds.filter(
          (edge) =>
            !nodeIds.includes(edge.source) && !nodeIds.includes(edge.target)
        )
      );

      // Clear selected node if it was deleted
      if (selectedNode && nodeIds.includes(selectedNode.id)) {
        setSelectedNode(null);
      }
    },
    [setEdges, selectedNode]
  );

  // Handle edge deletion
  const onEdgesDelete = useCallback((edgesToDelete) => {
    console.log("Deleting edges:", edgesToDelete);
  }, []);

  // Delete a specific node
  const deleteNode = useCallback(
    (nodeId) => {
      setNodes((nds) => nds.filter((node) => node.id !== nodeId));
      setEdges((eds) =>
        eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId)
      );
      setSelectedNode(null);
    },
    [setNodes, setEdges]
  );

  // Update node data when edited in settings panel
  const updateNodeData = useCallback(
    (nodeId, data) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return { ...node, data: { ...node.data, ...data } };
          }
          return node;
        })
      );
    },
    [setNodes]
  );

  // Clear flow to start new
  const handleClearFlow = useCallback(() => {
    if (
      window.confirm(
        "Are you sure you want to clear the entire flow? This cannot be undone."
      )
    ) {
      setNodes([]);
      setEdges([]);
      setSelectedNode(null);
      setSaveError("");
      localStorage.removeItem("chatbotFlow");
    }
  }, [setNodes, setEdges]);
  const handleSave = useCallback(() => {
    setSaveError("");

    // Check if there are any nodes
    if (nodes.length === 0) {
      setSaveError("Cannot save: Flow must contain at least one node");
      return;
    }

    // Check if all nodes have valid text
    const emptyNodes = nodes.filter((node) => !node.data?.text?.trim());
    if (emptyNodes.length > 0) {
      setSaveError(
        `Cannot save: ${emptyNodes.length} node(s) have empty messages`
      );
      return;
    }

    // Check if there are more than one nodes
    if (nodes.length > 1) {
      // Check if more than one node has empty target handles
      const nodesWithoutIncoming = nodes.filter((node) => {
        return !edges.some((edge) => edge.target === node.id);
      });

      if (nodesWithoutIncoming.length > 1) {
        setSaveError(
          "Cannot save: More than one node has empty target handles. Only one starting node is allowed."
        );
        return;
      }
    }

    // Save the flow
    const flowData = {
      nodes,
      edges,
      metadata: {
        nodeCount: nodes.length,
        edgeCount: edges.length,
        timestamp: new Date().toISOString(),
      },
    };

    console.log("Saving flow:", flowData);

    // Store in localStorage for demo purposes
    try {
      localStorage.setItem("chatbotFlow", JSON.stringify(flowData));
      alert("Flow saved successfully!");
    } catch (error) {
      setSaveError("Error saving flow: " + error.message);
    }
  }, [nodes, edges]);

  return (
    <div className="h-full flex">
      {/* Main flow area */}
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodesDelete={onNodesDelete}
          onEdgesDelete={onEdgesDelete}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          deleteKeyCode={["Delete", "Backspace"]}
          className="bg-background"
          colorMode={theme}
        >
          <Background />
          <Controls />
          <MiniMap />

          {/* Control panel */}
          <Panel position="top-right" className="p-2 space-y-2">
            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                size="sm"
                className="dark:text-white"
              >
                Save Flow
              </Button>
              <Button onClick={handleClearFlow} variant="outline" size="sm">
                Clear
              </Button>
            </div>
            {saveError && (
              <div className="text-destructive text-sm bg-destructive/10 p-2 rounded border max-w-64">
                {saveError}
              </div>
            )}
            <div className="text-xs text-muted-foreground">
              Nodes: {nodes.length} | Edges: {edges.length}
            </div>
          </Panel>
        </ReactFlow>
      </div>

      {/* Side panel - either nodes panel or settings panel */}
      <div className="w-80 border-l bg-card">
        {selectedNode ? (
          <SettingsPanel
            node={selectedNode}
            onUpdateNode={updateNodeData}
            onDeleteNode={deleteNode}
            onClose={() => setSelectedNode(null)}
          />
        ) : (
          <NodesPanel />
        )}
      </div>
    </div>
  );
};

// Main FlowBuilder component with ReactFlowProvider
const FlowBuilder = () => {
  return (
    <ReactFlowProvider>
      <FlowBuilderInner />
    </ReactFlowProvider>
  );
};

export default FlowBuilder;
