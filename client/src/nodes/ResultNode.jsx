import { Handle, Position } from "reactflow";

export default function ResultNode({ data }) {
  return (
    <div
      style={{
        padding: 10,
        background: "#222",
        color: "white",
        borderRadius: 8,
        width: 300,
      }}
    >
      <div style={{ minHeight: 80 }}>
        {data.response || "AI response will appear here"}
      </div>
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
