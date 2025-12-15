import type { RefObject, KeyboardEvent } from "react";
import { Tooltip, TextField } from "@mui/material";
import '../../styles/BaseNode.css'

interface EditableLabelProps {
    editing: boolean;
    value: string;
    placeholder: string;
    inputRef: RefObject<HTMLInputElement | null>;
    onChange: (value: string) => void;
    onBlur: () => void; // commit
    onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
    className?: string;

}

export function EditableLabel({
    editing,
    value,
    placeholder,
    inputRef,
    onChange,
    onBlur,
    onKeyDown,
    className,
}: EditableLabelProps) {
    if (editing) {
        return (
            <>
                <TextField
                    className="nodrag nopan"
                    variant="outlined"
                    size="small"
                    fullWidth
                    inputRef={inputRef}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={onBlur}
                    onKeyDown={onKeyDown}
                    placeholder={placeholder}
                    sx={{
                        '&& .MuiOutlinedInput-input': {
                            maxWidth: '110px',
                            height: '1em', 
                            padding: '3px 1.5px 3px 1.5px',
                            fontSize: '0.6rem',
                            fontWeight: 400,
                        },
                    }}
                />
            </>

        );
    }

    return (
        <>
            <Tooltip title={value || placeholder}>
                <span className={`node-label-text ${className ?? ""}`}>
                    {value || placeholder}
                </span>
            </Tooltip>
            <input
                type="text"
                tabIndex={-1}
                value={value}
                placeholder={placeholder}
                readOnly
                style={{
                    position: "absolute",
                    opacity: 0,
                    pointerEvents: "none",
                    height: 0,
                    width: 0,
                }}
            />
        </>
    );
}
