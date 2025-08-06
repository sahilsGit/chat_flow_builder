import React from "react";
import { MessageSquare, Info } from "lucide-react";

const NodesPanel = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4">Nodes Panel</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Drag and drop nodes to add them to your flow
      </p>

      <div className="space-y-2 mb-6">
        <div
          className="flex items-center gap-3 p-3 border rounded-lg cursor-grab hover:border-primary transition-colors bg-background active:cursor-grabbing"
          draggable
          onDragStart={(event) => onDragStart(event, "textNode")}
        >
          <MessageSquare className="w-5 h-5 text-primary" />
          <div>
            <div className="font-medium">Message</div>
            <div className="text-xs text-muted-foreground">
              Send a text message
            </div>
          </div>
        </div>

        {/* Placeholder for future node types */}
        <div className="text-xs text-muted-foreground text-center py-4 border-2 border-dashed border-muted rounded-lg">
          More node types coming soon...
        </div>
      </div>

      <div className="bg-muted/50 p-3 rounded-lg text-sm">
        <div className="flex items-start gap-2 mb-2">
          <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <div className="font-medium">Quick Tips</div>
        </div>
        <ul className="text-xs text-muted-foreground space-y-1 ml-6">
          <li>• Drag nodes from here to the canvas</li>
          <li>• Click a node to edit its settings</li>
          <li>• Connect nodes by dragging from output to input</li>
          <li>• Press Delete to remove selected nodes</li>
          <li>• Each source can only have one connection</li>
        </ul>
      </div>
    </div>
  );
};

export default NodesPanel;
