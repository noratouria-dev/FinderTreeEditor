import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";

const deleteElementsMock = vi.fn();

vi.mock("@xyflow/react", () => {
    return {
        Handle: (props: any) => (
            <div data-testid={`handle-${props.type}-${props.position}`} />
        ),
        Position: {
            Left: "left",
            Right: "right",
        },
        useReactFlow: () => ({
            deleteElements: deleteElementsMock,
        }),
    };
});

vi.mock("../../hooks/useEditableLabel", () => {
    return {
        useEditableLabel: () => ({
            editing: false,
            setEditing: vi.fn(),
            value: "",
            setValue: vi.fn(),
            inputRef: { current: null },
            commit: vi.fn(),
            onKeyDown: vi.fn(),
        }),
    };
});

import { AnswerNode } from "./AnswerNode";

describe("AnswerNode", () => {
    function renderAnswerNode(overrides?: Partial<any["data"]>) {
        const data = {
            label: "Antwort 1.0",
            onChangeLabel: vi.fn(),
            onAddChild: vi.fn(),
            onOpenProperties: vi.fn(),
            ...overrides,
        };

        const props: any = {
            id: "a-1",
            data,
            selected: false,
            dragging: false,
            isConnectable: true,
            xPos: 0,
            yPos: 0,
            zIndex: 0,
        };

        render(<AnswerNode {...props} />);
        return data;
    }

    it("zeigt den Hinweistext für eine Antwort an", () => {
        renderAnswerNode();

        expect(screen.getByPlaceholderText("Neue Antwort...")).toBeInTheDocument();
    });

    it("ruft onAddChild mit der Node-ID auf, wenn der + Button geklickt wird", () => {
        const data = renderAnswerNode();

        const addButton = screen.getByTitle("Frage hinzufügen");
        fireEvent.click(addButton);

        expect(data.onAddChild).toHaveBeenCalledTimes(1);
        expect(data.onAddChild).toHaveBeenCalledWith("a-1");
    });

    it("ruft onDelete mit der Node-ID auf, wenn der Papierkorb-Button geklickt wird", () => {
        const data = renderAnswerNode();

        const deleteButton = screen.getByTitle("Knoten löschen");
        fireEvent.click(deleteButton);

        expect(deleteElementsMock).toHaveBeenCalledTimes(1);
        expect(deleteElementsMock).toHaveBeenCalledWith({nodes: [{ id: "a-1" }]});
    });

    it("ruft onOpenProperties mit der Node-ID auf, wenn der Zahnrad-Button geklickt wird", () => {
        const data = renderAnswerNode();

        const propsButton = screen.getByTitle("Eigenschaften bearbeiten");
        fireEvent.click(propsButton);

        expect(data.onOpenProperties).toHaveBeenCalledTimes(1);
        expect(data.onOpenProperties).toHaveBeenCalledWith("a-1");
    });
});


