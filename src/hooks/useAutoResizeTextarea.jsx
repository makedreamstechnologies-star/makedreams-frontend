import { useEffect } from 'react'

export default function useAutoResizeTextarea(textareaRef, value) {
    useEffect(()=>{
        if (!textareaRef.current) return;

        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }, [value, textareaRef]);
}