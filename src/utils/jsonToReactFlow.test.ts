import { it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { jsonToFlowElements } from "./jsonToReactFlow";

it("importiert Finder-JSON als ReactFlow-Knoten und -Kanten", () => {
  const jsonTree = {
    text: "Frage 1",
    children: [
      {
        text: "Antwort 1.0",
        Property0: "value0",
      },
    ],
  };

  const { nodes, edges } = jsonToFlowElements(jsonTree);

  expect(nodes.length).toBe(2);
  expect(edges.length).toBe(1);

  const root = nodes[0];
  const child = nodes[1];

  expect(root.data.label).toBe("Frage 1");
  expect(child.data.label).toBe("Antwort 1.0");
  expect(child.data.properties).toEqual({ Property0: "value0" });

  expect(root.type).toBe("questionNode");
  expect(child.type).toBe("answerNode");
});
