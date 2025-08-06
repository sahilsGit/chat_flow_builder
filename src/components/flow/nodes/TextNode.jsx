import React from "react";
import { Handle, Position } from "@xyflow/react";
import { MessageSquare } from "lucide-react";

const TextNode = ({ data, selected }) => {
  return (
    <div
      className={`px-4 py-2 shadow-md rounded-md bg-card border-2 min-w-[200px] ${
        selected ? "border-primary" : "border-border"
      }`}
    >
      {/* Target handle - can have multiple incoming connections */}
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-primary border-2 !border-background"
        style={{ top: -6 }}
      />

      <div className="flex items-start gap-2">
        <MessageSquare className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="text-xs text-muted-foreground mb-1">Message</div>
          <div className="text-sm break-words">
            {data?.text || "Empty message"}
          </div>
        </div>
      </div>

      {/* Source handle - can only have one outgoing connection */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-primary border-2 !border-background"
        style={{ bottom: -6 }}
      />
    </div>
  );
};

export default TextNode;
