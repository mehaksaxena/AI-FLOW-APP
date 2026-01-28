import { Handle, Position } from "reactflow";

export default function InputNode({ data }) {
  return (
    <div
      style={{
        padding: 10,
        background: "#222",
        color: "white",
        borderRadius: 8,
        width: 250,
      }}
    >
      <textarea
        className="nodrag nopan"
        placeholder="Type your prompt..."
        value={data.prompt}
        onChange={(e) => data.setPrompt(e.target.value)}
        onMouseDown={(e) => e.stopPropagation()}
        style={{ width: "100%", height: 80 }}
      />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
