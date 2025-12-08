interface ImportExportBarProps {
    onImportClick: () => void;
    onExportClick: () => void;
}
export function ImportExportBar({ onImportClick, onExportClick }: ImportExportBarProps) {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                borderBottom: "1px solid #ddd",
                backgroundColor: "#f9f9f9",
                fontSize: 13,
                gap: 8,
            }}
        >
            <div style={{ fontWeight: 600 }}>FinderTreeEditor</div>

            <div style={{ display: "flex", gap: 8 }}>
                <button
                    type="button"
                    onClick={onImportClick}
                    style={{
                        padding: "4px 10px",
                        borderRadius: 4,
                        border: "1px solid #ccc",
                        background: "#ffffff",
                        cursor: "pointer",
                    }}
                >
                    JSON importieren
                </button>
                <button
                    type="button"
                    onClick={onExportClick}
                    style={{
                        padding: "4px 10px",
                        borderRadius: 4,
                        border: "1px solid #1976d2",
                        background: "#1976d2",
                        color: "#ffffff",
                        cursor: "pointer",
                    }}
                >
                    JSON exportieren
                </button>
            </div>
        </div>
    );
}



