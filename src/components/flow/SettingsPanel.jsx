import React, { useState, useEffect } from "react";
import { X, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";

const SettingsPanel = ({ node, onUpdateNode, onClose, onDeleteNode }) => {
  const [text, setText] = useState(node?.data?.text || "");
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setText(node?.data?.text || "");
    setHasChanges(false);
  }, [node]);

  useEffect(() => {
    setHasChanges(text !== (node?.data?.text || ""));
  }, [text, node?.data?.text]);

  const handleSave = () => {
    onUpdateNode(node.id, { text: text.trim() });
    setHasChanges(false);
    // Don't close automatically, let user decide
  };

  const handleCancel = () => {
    setText(node?.data?.text || "");
    setHasChanges(false);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this node?")) {
      if (onDeleteNode) {
        onDeleteNode(node.id);
      }
      onClose();
    }
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Message Settings</h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-8 w-8"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="message-text">Message Text</Label>
          <Textarea
            id="message-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your message..."
            rows={4}
          />
          <div className="text-xs text-muted-foreground">
            {text.length} characters
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleSave}
            className="flex-1"
            disabled={!hasChanges || text.trim().length === 0}
          >
            Save
          </Button>
          <Button
            variant="outline"
            onClick={handleCancel}
            className="flex-1"
            disabled={!hasChanges}
          >
            Cancel
          </Button>
        </div>

        {hasChanges && (
          <div className="text-xs text-amber-600 dark:text-amber-400">
            You have unsaved changes
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t">
        <h4 className="font-medium mb-2">Node Information</h4>
        <div className="text-sm text-muted-foreground space-y-1">
          <div>ID: {node?.id}</div>
          <div>Type: Text Message</div>
          <div>
            Position: {Math.round(node?.position?.x || 0)},{" "}
            {Math.round(node?.position?.y || 0)}
          </div>
        </div>

        <div className="mt-4">
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            className="w-full"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Node
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
