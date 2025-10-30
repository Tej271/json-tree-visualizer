import "./App.css";
import { useState } from "react";
import Visualizer from "./components/Visualizer";

function App() {
  const [jsonString, setJsonString] = useState("");
  const [validation, setValidation] = useState({ isValidJson: true, errorMessage: "" });
  const { isValidJson, errorMessage } = validation;
  const [lnodes, setNodes] = useState([]);
  const [ledges, setEdges] = useState([]);

  const traverseObject = (obj, nodes, edges, parentNode) => {
    console.log("traversing started..");
    const children = Object.keys(obj).length;
    const incrementFactor = 800 / children;
    Object.entries(obj).forEach(([key, value], index) => {
      if (typeof value === "object" && value !== null) {
        const newParentNode = {
          id: `n${nodes.length + 1}`,
          position: { x: incrementFactor * (index + 1), y: parentNode.position.y + 100 },
          data: { label: key || "Root" },
        };
        nodes.push(newParentNode);
        const parentEdge = {
          id: `n${parentNode.id}-n${newParentNode.id}`,
          source: `${parentNode.id}`,
          target: `${newParentNode.id}`,
        };
        edges.push(parentEdge);

        const localResult = traverseObject(value, nodes, edges, newParentNode);
        nodes = [...nodes, ...localResult.nodes];
        edges = [...edges, ...localResult.edges];
      } else {
        const keyNode = {
          id: `n${nodes.length + 1}`,
          position: { x: incrementFactor * (index + 1), y: parentNode.position.y + 100 },
          data: { label: key },
        };
        const valueNode = {
          id: `n${nodes.length + 2}`,
          position: { x: incrementFactor * (index + 1), y: parentNode.position.y + 100 + 50 },
          data: { label: String(value) },
        };
        nodes.push(keyNode);
        nodes.push(valueNode);
        const parentKeyEdge = {
          id: `n${parentNode.id}-n${keyNode.id}`,
          source: `${parentNode.id}`,
          target: `${keyNode.id}`,
        };
        edges.push(parentKeyEdge);
        const keyValueEdge = {
          id: `n${keyNode.id}-n${valueNode.id}`,
          source: `${keyNode.id}`,
          target: `${valueNode.id}`,
        };
        edges.push(keyValueEdge);
      }
    });

    return { nodes, edges };
  };

  const handleChange = (event) => {
    const inputValue = event.target.value;
    setJsonString(inputValue);

    try {
      JSON.parse(inputValue);
      setValidation({ isValidJson: true, errorMessage: "" });
    } catch (e) {
      setValidation({ isValidJson: false, errorMessage: e.message });
    }
  };

  const handleClick = () => {
    const originX = 400;
    const originY = 0;
    const RootNode = { id: `n0`, position: { x: originX, y: originY }, data: { label: "JSON" } };
    const nodes = [RootNode];
    const edges = [];
    const sanitizedJSON = jsonString
      .trim()
      .replace(/\s+/g, " ")
      .replace(/\r?\n|\r/g, "");
    const parsedJSON = JSON.parse(sanitizedJSON);
    const result = traverseObject(parsedJSON, nodes, edges, RootNode);
    setNodes(result.nodes);
    setEdges(result.edges);
  };

  return (
    <div className="flex w-screen h-screen">
      <div className="json-section">
        <h2>Enter JSON Data:</h2>
        <textarea
          id="json-input"
          value={jsonString}
          onChange={handleChange}
          rows="10"
          cols="50"
          style={{ borderColor: isValidJson ? "initial" : "red", border: "2px solid" }}
        />
        {errorMessage.length || <p style={{ color: "red" }}>{errorMessage}</p>}
        <button
          disabled={!isValidJson || jsonString.trim() === ""}
          style={{ backgroundColor: "#0a0a23", color: "white" }}
          onClick={handleClick}
        >
          Submit
        </button>
      </div>

      <Visualizer nodes={lnodes} edges={ledges} />
    </div>
  );
}

export default App;
