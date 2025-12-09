import { it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { getDescendantIds, applyAutoCollapseDepth, AUTO_OPEN_DEPTH } from "./autoCollapse";
import type { CustomNode ,CustomEdge } from "../model/nodeTypes";


// getDescendantIDs
it("liefert alle Nachfahren-IDs für einen Root-Knoten", () => {
  const edges: CustomEdge[] = [
    { id: "e1-2", source: "1", target: "2" } as any,
    { id: "e1-3", source: "1", target: "3" } as any,
    { id: "e2-4", source: "2", target: "4" } as any,
  ];

  const result = getDescendantIds("1", edges);

  expect(Array.from(result).sort()).toEqual(["2", "3", "4"]);
});


//applyAutoCollapseDepth
it("klappt Knoten ab Tiefe AUTO_OPEN_DEPTH ein und blendet tiefere Nachfahren aus", () => {
  const nodes: CustomNode[] = [
    { id: "1", data: {}, position: { x: 0, y: 0 }, origin: [0.5, 0.5] } as any,
    { id: "2", data: {}, position: { x: 0, y: 0 }, origin: [0.5, 0.5] } as any,
    { id: "3", data: {}, position: { x: 0, y: 0 }, origin: [0.5, 0.5] } as any,
    { id: "4", data: {}, position: { x: 0, y: 0 }, origin: [0.5, 0.5] } as any,
  ];

  const edges: CustomEdge[] = [
    { id: "e1-2", source: "1", target: "2" } as any,
    { id: "e2-3", source: "2", target: "3" } as any,
    { id: "e3-4", source: "3", target: "4" } as any,
  ];

  expect(AUTO_OPEN_DEPTH).toBe(2); 

  const { nodes: resultNodes } = applyAutoCollapseDepth(nodes, edges);

  const n1 = resultNodes.find((n) => n.id === "1")!;
  const n2 = resultNodes.find((n) => n.id === "2")!;
  const n3 = resultNodes.find((n) => n.id === "3")!;
  const n4 = resultNodes.find((n) => n.id === "4")!;

  expect(n1.hidden).toBeFalsy();
  expect(n1.data?.collapsed).not.toBeTruthy();

  expect(n2.hidden).toBeFalsy();
  expect(n2.data?.collapsed).not.toBeTruthy();

  expect(n3.hidden).toBeFalsy();
  expect(n3.data?.collapsed).toBe(true);

  expect(n4.hidden).toBe(true);
});
