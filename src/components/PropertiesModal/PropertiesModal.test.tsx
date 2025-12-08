
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { PropertiesModal } from "./PropertiesModal";

function createTestNode() {
    return {
        id: "n-1",
        data: {
            label: "Testknoten",
            properties: {
                Artikelnummer: "1234",
            },
        },
    } as any; 
}

describe("PropertiesModal", () => {
    it("zeigt den Knotennamen im Titel an", () => {
        const node = createTestNode();

        render(
            <PropertiesModal
                open={true}
                nodeLabel={node.data.label}
                properties={node.data.properties}
                onClose={() => { }}
                onSave={() => { }}
            />
        );
        console.log(node.data.label);

        expect(screen.getByText('Eigenschaften für "Testknoten"')).toBeInTheDocument();
        expect(screen.getByText(`Eigenschaften für "${node.data.label}"`)).toBeInTheDocument();
    });

    it("zeigt vorhandene Properties als Key/Value an", () => {
        const node = createTestNode();

        render(
            <PropertiesModal
                open={true}
                nodeLabel={node.data.label}
                properties={node.data.properties}
                onClose={() => { }}
                onSave={() => { }}
            />
        );

        expect(screen.getByDisplayValue("Artikelnummer")).toBeInTheDocument();
        expect(screen.getByDisplayValue("1234")).toBeInTheDocument();
    });

    it("ruft onSave mit den aktuellen Properties auf, wenn Speichern geklickt wird", () => {
        const node = createTestNode();
        const handleSave = vi.fn();

        render(
            <PropertiesModal
                open={true}
                nodeLabel={node.data.label}
                properties={node.data.properties}
                onClose={() => { }}
                onSave={handleSave}
            />
        );

        const valueInput = screen.getByDisplayValue("1234");
        fireEvent.change(valueInput, { target: { value: "5678" } });

        const saveButton = screen.getByText("Speichern");
        fireEvent.click(saveButton);

        expect(handleSave).toHaveBeenCalledTimes(1);
        expect(handleSave).toHaveBeenCalledWith({
            Artikelnummer: "5678",
        });
    });
});

