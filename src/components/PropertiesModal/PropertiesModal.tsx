import { useEffect, useState } from "react";
import { v4 as uuidv4 } from 'uuid';

interface PropertyRow {
    id: string;
    key: string;
    value: string;
}

export interface PropertiesModalProps {
    open: boolean;
    nodeLabel?: string; // z.B. aktueller Knotentext für den Titel
    properties: Record<string, string>;
    onClose: () => void;
    onSave: (properties: Record<string, string>) => void;
}

export function PropertiesModal({
    open,
    nodeLabel,
    properties,
    onClose,
    onSave,
}: PropertiesModalProps) {
    const [rows, setRows] = useState<PropertyRow[]>([]);

    useEffect(() => {
        if (!open) return;

        const initialRows: PropertyRow[] = Object.entries(properties ?? {}).map(
            ([key, value]) => ({
                id: uuidv4(),
                key,
                value,
            })
        );

        if (initialRows.length === 0) {
            initialRows.push({
                id: uuidv4(),
                key: "",
                value: "",
            });
        }

        setRows(initialRows);
    }, [open, properties]);

    if (!open) {
        return null;
    }

    const handleChangeKey = (id: string, newKey: string) => {
        setRows((prev) =>
            prev.map((row) => (row.id === id ? { ...row, key: newKey } : row))
        );
    };

    const handleChangeValue = (id: string, newValue: string) => {
        setRows((prev) =>
            prev.map((row) => (row.id === id ? { ...row, value: newValue } : row))
        );
    };

    const handleAddRow = () => {
        setRows((prev) => [
            ...prev,
            { id: crypto.randomUUID(), key: "", value: "" },
        ]);
    };

    const handleRemoveRow = (id: string) => {
        setRows((prev) => prev.filter((row) => row.id !== id));
    };

    const handleCancel = () => {
        onClose();
    };

    const handleSave = () => {
        const result: Record<string, string> = {};

        for (const row of rows) {
            const trimmedKey = row.key.trim();
            if (!trimmedKey) continue; // leere Keys ignorieren
            result[trimmedKey] = row.value;
        }

        onSave(result);
        onClose();
    };

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000,
            }}
        >
            <div
                style={{
                    backgroundColor: "#ffffff",
                    borderRadius: 8,
                    padding: 16,
                    minWidth: 360,
                    maxWidth: 480,
                    maxHeight: "80vh",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                }}
            >
                <div
                    style={{
                        fontWeight: 600,
                        fontSize: 14,
                        marginBottom: 4,
                    }}
                >
                    Eigenschaften {nodeLabel ? `für "${nodeLabel}"` : ""}
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 40px",
                        gap: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        opacity: 0.7,
                    }}
                >
                    <div>Key</div>
                    <div>Value</div>
                    <div></div>
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        overflowY: "auto",
                    }}
                >
                    {rows.map((row) => (
                        <div
                            key={row.id}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr 40px",
                                gap: 8,
                                alignItems: "center",
                            }}
                        >
                            <input
                                type="text"
                                value={row.key}
                                onChange={(e) => handleChangeKey(row.id, e.target.value)}
                                placeholder="z.B. Artikelnummer"
                                style={{
                                    width: "100%",
                                    borderRadius: 4,
                                    border: "1px solid #ccc",
                                    padding: "4px 6px",
                                    fontSize: 12,
                                }}
                            />
                            <input
                                type="text"
                                value={row.value}
                                onChange={(e) => handleChangeValue(row.id, e.target.value)}
                                placeholder="Wert"
                                style={{
                                    width: "100%",
                                    borderRadius: 4,
                                    border: "1px solid #ccc",
                                    padding: "4px 6px",
                                    fontSize: 12,
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => handleRemoveRow(row.id)}
                                title="Eigenschaft entfernen"
                                style={{
                                    border: "none",
                                    background: "transparent",
                                    cursor: "pointer",
                                    fontSize: 16,
                                }}
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={handleAddRow}
                    style={{
                        alignSelf: "flex-start",
                        marginTop: 4,
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        fontSize: 12,
                    }}
                >
                    ＋ Eigenschaft hinzufügen
                </button>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: 8,
                        marginTop: 8,
                    }}
                >
                    <button
                        type="button"
                        onClick={handleCancel}
                        style={{
                            borderRadius: 4,
                            border: "1px solid #ccc",
                            padding: "4px 10px",
                            fontSize: 12,
                            background: "#f5f5f5",
                            cursor: "pointer",
                        }}
                    >
                        Abbrechen
                    </button>
                    <button
                        type="button"
                        onClick={handleSave}
                        style={{
                            borderRadius: 4,
                            border: "none",
                            padding: "4px 10px",
                            fontSize: 12,
                            background: "#1976d2",
                            color: "#fff",
                            cursor: "pointer",
                        }}
                    >
                        Speichern
                    </button>
                </div>
            </div>
        </div>
    );
}



