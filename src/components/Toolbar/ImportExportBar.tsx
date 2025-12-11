import { Toolbar, Button, Typography  } from "@mui/material";

interface ImportExportBarProps {
    onImportClick: () => void;
    onExportClick: () => void;
}
export function ImportExportBar({ onImportClick, onExportClick }: ImportExportBarProps) {
    return (
        <>
        <Typography>Finder Datenpflege</Typography>
            <Toolbar>

                        <Button
                            variant="import"
                            onClick={onImportClick}
                        >
                            JSON importieren
                        </Button>
                        
                        <Button
                            variant="export"
                            onClick={onExportClick}
                        >
                            JSON exportieren
                        </Button>
       
            </Toolbar>

        </>
    );
}



