import { useEffect, useRef, useState } from "react";
import Draggable from "react-draggable";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TableFooter,
    TextField,
    Paper,
    Box,
    type PaperProps,
} from "@mui/material";
import ContentSaveOutline from "mdi-material-ui/ContentSaveOutline";
import RenameOutline from "mdi-material-ui/RenameOutline";
import DeleteOutline from "mdi-material-ui/DeleteOutline";

export interface PropertiesModalProps {
    open: boolean;
    nodeLabel?: string; // aktueller Knotentext für den Titel
    properties: Record<string, string>;
    onClose: () => void;
    onSave: (properties: Record<string, string>) => void;
}

type Row = {
    id: string;
    key: string;
    value: string;
    isEditing: boolean;
};

function createRowsFromProps(props: Record<string, string> | undefined): Row[] {
    const entries = Object.entries(props ?? {});
    if (entries.length === 0) {
        // keine Eigenschaften -> eine leere, direkt editierbare Zeile
        return [
            {
                id: crypto.randomUUID(),
                key: "",
                value: "",
                isEditing: true,
            },
        ];
    }

    return entries.map(([key, value]) => ({
        id: crypto.randomUUID(),
        key,
        value,
        isEditing: false,
    }));
}

// Draggable-Paper für den Dialog
function PaperComponent(props: PaperProps) {
    const nodeRef = useRef<HTMLDivElement>(null);

    return (
        <Draggable
            nodeRef={nodeRef}
            handle="#draggable-dialog-title"
            cancel={'[class*="MuiDialogContent-root"]'}
        >
            <Paper {...props} ref={nodeRef} />
        </Draggable>
    );
}

export function PropertiesModal({
    open,
    nodeLabel,
    properties,
    onClose,
    onSave,
}: PropertiesModalProps) {
    const [rows, setRows] = useState<Row[]>(() =>
        createRowsFromProps(properties)
    );
    const [originalRows, setOriginalRows] = useState<Row[]>(() =>
        createRowsFromProps(properties)
    );

    // Beim Öffnen: Rows aus den aktuellen Properties neu bauen
    useEffect(() => {
        if (!open) return;
        const next = createRowsFromProps(properties);
        setRows(next);
        setOriginalRows(next);
    }, [open, properties]);

    const handleAddRow = () => {
        setRows((prev) => [
            ...prev,
            { id: crypto.randomUUID(), key: "", value: "", isEditing: true },
        ]);
    };

    const handleRemoveRow = (id: string) => {
        setRows((prev) => prev.filter((r) => r.id !== id));
    };

    const handleChangeRow = (
        id: string,
        field: "key" | "value",
        newVal: string
    ) => {
        setRows((prev) =>
            prev.map((r) => (r.id === id ? { ...r, [field]: newVal } : r))
        );
    };

    const handleToggleEdit = (id: string, isEditing: boolean) => {
        setRows((prev) =>
            prev.map((r) => (r.id === id ? { ...r, isEditing } : r))
        );
    };

    const handleSaveAll = () => {
        const result: Record<string, string> = {};
        rows.forEach(({ key, value }) => {
            const trimmedKey = key.trim();
            if (trimmedKey) {
                result[trimmedKey] = value.trim();
            }
        });

        onSave(result);
        onClose();
    };

    const handleCancel = () => {
        setRows(originalRows); // Ursprungszustand zurück
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleCancel}
            PaperComponent={PaperComponent}
            aria-labelledby="draggable-dialog-title"
            scroll="paper"
        >
            <DialogTitle id="draggable-dialog-title">
                {nodeLabel ? <>Eigenschaften für „{nodeLabel}“</> : "Eigenschaften"}
            </DialogTitle>

            <DialogContent>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Eigenschaft</TableCell>
                            <TableCell>Wert</TableCell>
                            <TableCell align="right">Aktion</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {rows.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell>
                                    {row.isEditing ? (
                                        <TextField
                                            variant="outlined"
                                            size="small"
                                            fullWidth
                                            value={row.key}
                                            onChange={(e) =>
                                                handleChangeRow(row.id, "key", e.target.value)
                                            }
                                        />
                                    ) : (
                                        <span>{row.key}</span>
                                    )}
                                </TableCell>

                                <TableCell>
                                    {row.isEditing ? (
                                        <TextField
                                            variant="outlined"
                                            size="small"
                                            fullWidth
                                            value={row.value}
                                            onChange={(e) =>
                                                handleChangeRow(row.id, "value", e.target.value)
                                            }
                                        />
                                    ) : (
                                        <span>{row.value}</span>
                                    )}
                                </TableCell>

                                <TableCell align="right">
                                    <Box display="flex" justifyContent="flex-end" gap={1}>
                                        {row.isEditing ? (
                                            <ContentSaveOutline
                                                onClick={() => handleToggleEdit(row.id, false)}
                                                style={{ cursor: "pointer" }}
                                            />
                                        ) : (
                                            <RenameOutline
                                                onClick={() => handleToggleEdit(row.id, true)}
                                                style={{ cursor: "pointer" }}
                                            />
                                        )}

                                        <DeleteOutline
                                            onClick={() => handleRemoveRow(row.id)}
                                            style={{ cursor: "pointer" }}
                                        />
                                    </Box>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>

                    <TableFooter>
                        <Button onClick={handleAddRow}>
                            <span>Eigenschaft hinzufügen</span>
                        </Button>
                    </TableFooter>
                </Table>
            </DialogContent>

            <DialogActions>
                <Button variant="save" onClick={handleSaveAll}>
                    <span>Speichern</span>
                </Button>
                <Button variant="cancel" onClick={handleCancel}>
                    <span>Abbrechen</span>
                </Button>
            </DialogActions>
        </Dialog>
    );
}
