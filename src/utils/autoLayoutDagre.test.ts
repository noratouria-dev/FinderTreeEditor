import { describe, it, expect } from "vitest";
import { autoLayout } from "./autoLayoutDagre";
import type { CustomNode, CustomEdge } from "../model/nodeTypes";

describe("autoLayout", () => {
    it("setzt für alle Nodes Positionen auf Basis des Graphen", () => {
        const nodes: CustomNode[] = [
            { id: "q1", type: "questionNode", position: { x: 0, y: 0 }, data: {} },
            { id: "a1", type: "answerNode", position: { x: 0, y: 0 }, data: {} },
        ];

        const edges: CustomEdge[] = [
            { id: "e-q1-a1", source: "q1", target: "a1" },
        ];

        const laidOut = autoLayout(nodes, edges);

        expect(laidOut).toHaveLength(2);
        expect(laidOut.map(n => n.id)).toEqual(["q1", "a1"]);

        laidOut.forEach(node => {
            expect(node.position.x).toBeTypeOf("number");
            expect(node.position.y).toBeTypeOf("number");
        });

        const q1 = laidOut.find(n => n.id === "q1")!;
        const a1 = laidOut.find(n => n.id === "a1")!;
        expect(q1.position.x).toBeLessThan(a1.position.x);
    });
});
