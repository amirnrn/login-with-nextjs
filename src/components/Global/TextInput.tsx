"use client";

import { useMemo } from "react";
import React from "react";
import { TextInputProps } from "@/types/TextInputType";
import style from "@/assets/style/TextInput.module.scss";

function TextInputComponent({
    variant,
    size,
    customStyle,
    value,
    onChange,
    placeholder,
}: TextInputProps) {
    const className = useMemo(() => {
        const baseClass = style.TextInput;
        const variantClass = style[`TextInput--${variant}`] || "";
        const sizeClass = style[`TextInput--${size}`] || "";

        return `${baseClass} ${variantClass} ${sizeClass}`.trim();
    }, [variant, size]);

    return (
        <input
            type="text"
            placeholder={placeholder}
            value={value}
            className={className}
            style={customStyle}
            onChange={(e) => onChange(e.target.value)}
        />
    );
}

const TextInput = React.memo(TextInputComponent);
export default TextInput;
