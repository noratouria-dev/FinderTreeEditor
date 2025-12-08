import { useState, useRef, useEffect, type KeyboardEvent } from "react";

export function useEditableLabel(initial: string, onCommit: (value: string) => void) {       
    const [editing, setEditing] = useState(initial.trim() === "");      
    const [value, setValue] = useState(initial);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {                  
        if (editing) {
            inputRef.current?.focus();
        }
    }, [editing]);

    const commit = () => {
        setEditing(false);
        onCommit(value);
    }
        ;
    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            commit();
        }
    }

    return { editing, setEditing, value, setValue, inputRef, commit, onKeyDown };
}