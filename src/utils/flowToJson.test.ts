import { it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { flowToJson } from "./flowToJson";
import type { CustomNode, CustomEdge } from "../model/nodeTypes";

it("exportiert einen einfachen Baum als Finder-JSON", () => {
  const nodes: CustomNode[] = [
    {
      id: "q-1",
      type: "questionNode",
      position: { x: 0, y: 0 },
      origin: [0.5, 0.5],
      data: { label: "Frage 1", properties: {} },
    },
    {
      id: "a-1",
      type: "answerNode",
      position: { x: 0, y: 100 },
      origin: [0.5, 0.5],
      data: {
        label: "Antwort 1.0",
        properties: { Property0: "value0" },
      },
    },
  ];

  const edges: CustomEdge[] = [
    { id: "e1-2", source: "q-1", target: "a-1" },
  ] as any;

  const json = flowToJson(nodes, edges);

  expect(json).toEqual({
    text: "Frage 1",
    children: [
      {
        text: "Antwort 1.0",
        Property0: "value0",
      },
    ],
  });
});
