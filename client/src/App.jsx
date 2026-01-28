import { useState, useMemo } from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";

import InputNode from "./nodes/InputNode";
import ResultNode from "./nodes/ResultNode";
import { askAI, saveToDB } from "./api";

const nodeTypes = {
  inputNode: InputNode,
  resultNode: ResultNode,
};

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const runFlow = async () => {
    const data = await askAI(prompt);
    setResponse(data.answer);
  };

  const saveData = async () => {
    await saveToDB(prompt, response);
    alert("Saved to MongoDB");
  };

  const nodes = useMemo(() => [
    {
      id: "1",
      type: "inputNode",
      position: { x: 200, y: 200 },
      data: { prompt, setPrompt },
    },
    {
      id: "2",
      type: "resultNode",
      position: { x: 600, y: 200 },
      data: { response },
    },
  ], [prompt, response]);

  const edges = useMemo(() => [
    { id: "e1-2", source: "1", target: "2" }
  ], []);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <div style={{ position: "absolute", top: 10, left: 10, zIndex: 10 }}>
        <button onClick={runFlow}>Run Flow</button>
        <button onClick={saveData}>Save</button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        panOnDrag={false}
        panOnScroll={false}
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
